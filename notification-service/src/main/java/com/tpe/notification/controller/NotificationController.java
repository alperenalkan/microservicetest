package com.tpe.notification.controller;

import com.tpe.notification.dto.NotificationRequest;
import com.tpe.notification.entity.Notification;
import com.tpe.notification.service.NotificationService;
import com.tpe.common.dto.ApiResponse;
import javax.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
public class NotificationController {
    
    private final NotificationService notificationService;
    
    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<Notification>> createNotification(@Valid @RequestBody NotificationRequest request) {
        Notification notification = notificationService.createNotification(request);
        return ResponseEntity.ok(ApiResponse.success("Notification created successfully", notification));
    }
    
    @PostMapping("/{id}/send")
    public ResponseEntity<ApiResponse<Notification>> sendNotification(@PathVariable Long id) {
        Notification notification = notificationService.sendNotification(id);
        return ResponseEntity.ok(ApiResponse.success("Notification sent successfully", notification));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Notification>> getNotification(@PathVariable Long id) {
        Notification notification = notificationService.getNotification(id);
        return ResponseEntity.ok(ApiResponse.success(notification));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Notification>>> getNotificationsByUserId(@PathVariable Long userId) {
        List<Notification> notifications = notificationService.getNotificationsByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success(notifications));
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Notification>>> getAllNotifications() {
        List<Notification> notifications = notificationService.getAllNotifications();
        return ResponseEntity.ok(ApiResponse.success(notifications));
    }
    
    @GetMapping("/pending")
    public ResponseEntity<ApiResponse<List<Notification>>> getPendingNotifications() {
        List<Notification> notifications = notificationService.getPendingNotifications();
        return ResponseEntity.ok(ApiResponse.success(notifications));
    }
}
