package com.tpe.notification.service;

import com.tpe.notification.dto.NotificationRequest;
import com.tpe.notification.entity.Notification;
import com.tpe.notification.repository.NotificationRepository;
import com.tpe.common.exception.MicroserviceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {
    
    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);
    
    private final NotificationRepository notificationRepository;
    private final JavaMailSender mailSender;
    private final SmsService smsService;
    
    public NotificationService(NotificationRepository notificationRepository, 
                              JavaMailSender mailSender, 
                              SmsService smsService) {
        this.notificationRepository = notificationRepository;
        this.mailSender = mailSender;
        this.smsService = smsService;
    }
    
    @Transactional
    public Notification createNotification(NotificationRequest request) {
        Notification notification = new Notification();
        notification.setUserId(request.getUserId());
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(mapType(request.getType()));
        notification.setChannel(mapChannel(request.getChannel()));
        notification.setRecipientEmail(request.getRecipientEmail());
        notification.setRecipientPhone(request.getRecipientPhone());
        notification.setStatus(Notification.NotificationStatus.PENDING);
        
        return notificationRepository.save(notification);
    }
    
    @Transactional
    public Notification sendNotification(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new MicroserviceException("Notification not found"));
        
        try {
            switch (notification.getChannel()) {
                case EMAIL:
                    sendEmail(notification);
                    break;
                case SMS:
                    sendSms(notification);
                    break;
                case PUSH:
                    sendPushNotification(notification);
                    break;
                default:
                    throw new MicroserviceException("Unsupported notification channel");
            }
            
            notification.setStatus(Notification.NotificationStatus.SENT);
            notification.setSentAt(java.time.LocalDateTime.now());
            
        } catch (Exception e) {
            notification.setStatus(Notification.NotificationStatus.FAILED);
            notification.setFailureReason(e.getMessage());
            log.error("Failed to send notification: {}", e.getMessage(), e);
        }
        
        return notificationRepository.save(notification);
    }
    
    private void sendEmail(Notification notification) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(notification.getRecipientEmail());
        message.setSubject(notification.getTitle());
        message.setText(notification.getMessage());
        
        mailSender.send(message);
        log.info("Email sent successfully to: {}", notification.getRecipientEmail());
    }
    
    private void sendSms(Notification notification) {
        // Simulate SMS sending (in real implementation, use SMS provider like Twilio)
        smsService.sendSms(notification.getRecipientPhone(), notification.getMessage());
        log.info("SMS sent successfully to: {}", notification.getRecipientPhone());
    }
    
    private void sendPushNotification(Notification notification) {
        // Simulate push notification (in real implementation, use Firebase, etc.)
        log.info("Push notification sent successfully to user: {}", notification.getUserId());
    }
    
    @KafkaListener(topics = "order-events", groupId = "notification-service")
    public void handleOrderEvent(String event) {
        log.info("Received order event: {}", event);
        
        // Parse the event and create appropriate notifications
        // This is a simplified example - in real implementation, parse JSON
        if (event.contains("ORDER_CONFIRMED")) {
            // Create order confirmation notification
            NotificationRequest request = new NotificationRequest();
            request.setUserId(1L); // Extract from event
            request.setTitle("Order Confirmed");
            request.setMessage("Your order has been confirmed and is being processed.");
            request.setType(NotificationRequest.NotificationType.ORDER_CONFIRMED);
            request.setChannel(NotificationRequest.NotificationChannel.EMAIL);
            request.setRecipientEmail("user@example.com"); // Extract from event
            
            Notification notification = createNotification(request);
            sendNotification(notification.getId());
        }
    }
    
    @KafkaListener(topics = "payment-events", groupId = "notification-service")
    public void handlePaymentEvent(String event) {
        log.info("Received payment event: {}", event);
        
        if (event.contains("PAYMENT_SUCCESS")) {
            // Create payment success notification
            NotificationRequest request = new NotificationRequest();
            request.setUserId(1L); // Extract from event
            request.setTitle("Payment Successful");
            request.setMessage("Your payment has been processed successfully.");
            request.setType(NotificationRequest.NotificationType.PAYMENT_SUCCESS);
            request.setChannel(NotificationRequest.NotificationChannel.EMAIL);
            request.setRecipientEmail("user@example.com"); // Extract from event
            
            Notification notification = createNotification(request);
            sendNotification(notification.getId());
        }
    }
    
    public Notification getNotification(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new MicroserviceException("Notification not found"));
    }
    
    public List<Notification> getNotificationsByUserId(Long userId) {
        return notificationRepository.findByUserId(userId);
    }
    
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }
    
    public List<Notification> getPendingNotifications() {
        return notificationRepository.findByStatus(Notification.NotificationStatus.PENDING);
    }
    
    private Notification.NotificationType mapType(NotificationRequest.NotificationType type) {
        switch (type) {
            case ORDER_CONFIRMED:
                return Notification.NotificationType.ORDER_CONFIRMED;
            case ORDER_SHIPPED:
                return Notification.NotificationType.ORDER_SHIPPED;
            case ORDER_DELIVERED:
                return Notification.NotificationType.ORDER_DELIVERED;
            case PAYMENT_SUCCESS:
                return Notification.NotificationType.PAYMENT_SUCCESS;
            case PAYMENT_FAILED:
                return Notification.NotificationType.PAYMENT_FAILED;
            case ACCOUNT_CREATED:
                return Notification.NotificationType.ACCOUNT_CREATED;
            case PASSWORD_RESET:
                return Notification.NotificationType.PASSWORD_RESET;
            case PROMOTIONAL:
                return Notification.NotificationType.PROMOTIONAL;
            default:
                throw new IllegalArgumentException("Unknown notification type: " + type);
        }
    }
    
    private Notification.NotificationChannel mapChannel(NotificationRequest.NotificationChannel channel) {
        switch (channel) {
            case EMAIL:
                return Notification.NotificationChannel.EMAIL;
            case SMS:
                return Notification.NotificationChannel.SMS;
            case PUSH:
                return Notification.NotificationChannel.PUSH;
            default:
                throw new IllegalArgumentException("Unknown notification channel: " + channel);
        }
    }
}
