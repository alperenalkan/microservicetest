package com.tpe.user.controller;

import com.tpe.user.dto.UserProfileRequest;
import com.tpe.user.entity.UserProfile;
import com.tpe.user.service.UserProfileService;
import com.tpe.common.dto.ApiResponse;
import javax.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
public class UserProfileController {
    
    private final UserProfileService userProfileService;
    
    public UserProfileController(UserProfileService userProfileService) {
        this.userProfileService = userProfileService;
    }
    
    @PostMapping("/{userId}/profile")
    public ResponseEntity<ApiResponse<UserProfile>> createProfile(
            @PathVariable Long userId,
            @Valid @RequestBody UserProfileRequest request) {
        UserProfile profile = userProfileService.createProfile(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Profile created successfully", profile));
    }
    
    @PutMapping("/{userId}/profile")
    public ResponseEntity<ApiResponse<UserProfile>> updateProfile(
            @PathVariable Long userId,
            @Valid @RequestBody UserProfileRequest request) {
        UserProfile profile = userProfileService.updateProfile(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", profile));
    }
    
    @GetMapping("/{userId}/profile")
    public ResponseEntity<ApiResponse<UserProfile>> getProfile(@PathVariable Long userId) {
        UserProfile profile = userProfileService.getProfile(userId);
        return ResponseEntity.ok(ApiResponse.success(profile));
    }
    
    @GetMapping("/profiles")
    public ResponseEntity<ApiResponse<List<UserProfile>>> getAllProfiles() {
        List<UserProfile> profiles = userProfileService.getAllProfiles();
        return ResponseEntity.ok(ApiResponse.success(profiles));
    }
    
    @DeleteMapping("/{userId}/profile")
    public ResponseEntity<ApiResponse<Void>> deleteProfile(@PathVariable Long userId) {
        userProfileService.deleteProfile(userId);
        return ResponseEntity.ok(ApiResponse.<Void>success("Profile deleted successfully", null));
    }
}
