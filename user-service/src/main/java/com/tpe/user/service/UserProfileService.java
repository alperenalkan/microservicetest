package com.tpe.user.service;

import com.tpe.user.dto.UserProfileRequest;
import com.tpe.user.entity.UserProfile;
import com.tpe.user.repository.UserProfileRepository;
import com.tpe.common.exception.MicroserviceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Service
public class UserProfileService {
    
    private static final Logger log = LoggerFactory.getLogger(UserProfileService.class);
    
    private final UserProfileRepository userProfileRepository;
    
    public UserProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }
    
    public UserProfile createProfile(Long userId, UserProfileRequest request) {
        if (userProfileRepository.existsByUserId(userId)) {
            throw new MicroserviceException("User profile already exists");
        }
        
        UserProfile profile = new UserProfile();
        profile.setUserId(userId);
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhoneNumber(request.getPhoneNumber());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setPostalCode(request.getPostalCode());
        profile.setProfilePicture(request.getProfilePicture());
        
        if (request.getDateOfBirth() != null && !request.getDateOfBirth().isEmpty()) {
            profile.setDateOfBirth(LocalDateTime.parse(request.getDateOfBirth(), DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        }
        
        return userProfileRepository.save(profile);
    }
    
    public UserProfile updateProfile(Long userId, UserProfileRequest request) {
        UserProfile profile = userProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new MicroserviceException("User profile not found"));
        
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhoneNumber(request.getPhoneNumber());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setPostalCode(request.getPostalCode());
        profile.setProfilePicture(request.getProfilePicture());
        
        if (request.getDateOfBirth() != null && !request.getDateOfBirth().isEmpty()) {
            profile.setDateOfBirth(LocalDateTime.parse(request.getDateOfBirth(), DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        }
        
        return userProfileRepository.save(profile);
    }
    
    public UserProfile getProfile(Long userId) {
        return userProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new MicroserviceException("User profile not found"));
    }
    
    public List<UserProfile> getAllProfiles() {
        return userProfileRepository.findAll();
    }
    
    public void deleteProfile(Long userId) {
        UserProfile profile = userProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new MicroserviceException("User profile not found"));
        userProfileRepository.delete(profile);
    }
}
