package com.tpe.auth.service;

import com.tpe.auth.dto.AuthResponse;
import com.tpe.auth.dto.LoginRequest;
import com.tpe.auth.dto.RegisterRequest;
import com.tpe.auth.entity.User;
import com.tpe.auth.repository.UserRepository;
import com.tpe.common.exception.MicroserviceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    
    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }
    
    public AuthResponse register(RegisterRequest request) {
        log.info("Starting user registration for username: {}", request.getUsername());
        
        if (userRepository.existsByUsername(request.getUsername())) {
            log.warn("Registration failed - Username already taken: {}", request.getUsername());
            throw new MicroserviceException("Username is already taken!");
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            log.warn("Registration failed - Email already in use: {}", request.getEmail());
            throw new MicroserviceException("Email is already in use!");
        }
        
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setRole(User.Role.USER);
        
        userRepository.save(user);
        log.info("User successfully registered with ID: {}", user.getId());
        
        String token = jwtService.generateToken(user.getUsername());
        log.info("JWT token generated for user: {}", user.getUsername());
        
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getRole().name());
    }
    
    public AuthResponse login(LoginRequest request) {
        log.info("Login attempt for username/email: {}", request.getUsernameOrEmail());
        
        User user = userRepository.findByUsernameOrEmail(request.getUsernameOrEmail(), request.getUsernameOrEmail())
                .orElseThrow(() -> {
                    log.warn("Login failed - User not found: {}", request.getUsernameOrEmail());
                    return new MicroserviceException("Invalid username/email or password");
                });
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            log.warn("Login failed - Invalid password for user: {}", user.getUsername());
            throw new MicroserviceException("Invalid username/email or password");
        }
        
        if (!user.isEnabled()) {
            log.warn("Login failed - Account disabled for user: {}", user.getUsername());
            throw new MicroserviceException("User account is disabled");
        }
        
        String token = jwtService.generateToken(user.getUsername());
        log.info("Login successful for user: {}", user.getUsername());
        
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getRole().name());
    }
    
    public User validateToken(String token) {
        log.debug("Validating JWT token");
        String username = jwtService.extractUsername(token);
        log.debug("Token validation for user: {}", username);
        
        return userRepository.findByUsername(username)
                .orElseThrow(() -> {
                    log.warn("Token validation failed - User not found: {}", username);
                    return new MicroserviceException("Invalid token");
                });
    }
}
