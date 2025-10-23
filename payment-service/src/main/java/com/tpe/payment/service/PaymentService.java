package com.tpe.payment.service;

import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import com.tpe.payment.dto.PaymentRequest;
import com.tpe.payment.entity.Payment;
import com.tpe.payment.repository.PaymentRepository;
import com.tpe.common.exception.MicroserviceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import java.util.List;

@Service
public class PaymentService {
    
    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);
    
    private final PaymentRepository paymentRepository;
    
    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }
    
    @Value("${stripe.secret-key}")
    private String stripeSecretKey;
    
    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeSecretKey;
    }
    
    @Transactional
    public Payment processPayment(PaymentRequest request) {
        Payment payment = new Payment();
        payment.setOrderId(request.getOrderId());
        payment.setUserId(request.getUserId());
        payment.setAmount(request.getAmount());
        // Map PaymentRequest.PaymentMethod to Payment.PaymentMethod
        Payment.PaymentMethod paymentMethod = Payment.PaymentMethod.valueOf(request.getPaymentMethod().name());
        payment.setPaymentMethod(paymentMethod);
        payment.setStatus(Payment.PaymentStatus.PENDING);
        
        try {
            if (request.getPaymentMethod() == PaymentRequest.PaymentMethod.STRIPE) {
                processStripePayment(payment, request.getStripeToken());
            } else {
                // For other payment methods, simulate success for demo
                payment.setStatus(Payment.PaymentStatus.SUCCESS);
            }
        } catch (Exception e) {
            payment.setStatus(Payment.PaymentStatus.FAILED);
            payment.setFailureReason(e.getMessage());
        }
        
        return paymentRepository.save(payment);
    }
    
    private void processStripePayment(Payment payment, String stripeToken) throws StripeException {
        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(payment.getAmount().multiply(java.math.BigDecimal.valueOf(100)).longValue()) // Convert to cents
                .setCurrency("usd")
                .setPaymentMethod(stripeToken)
                .setConfirmationMethod(PaymentIntentCreateParams.ConfirmationMethod.MANUAL)
                .setConfirm(true)
                .build();
        
        PaymentIntent paymentIntent = PaymentIntent.create(params);
        
        if ("succeeded".equals(paymentIntent.getStatus())) {
            payment.setStatus(Payment.PaymentStatus.SUCCESS);
            payment.setStripePaymentIntentId(paymentIntent.getId());
            // Stripe charge ID will be set separately if needed
        } else {
            payment.setStatus(Payment.PaymentStatus.FAILED);
            payment.setFailureReason("Payment failed");
        }
    }
    
    public Payment getPayment(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new MicroserviceException("Payment not found"));
    }
    
    public List<Payment> getPaymentsByOrderId(Long orderId) {
        return paymentRepository.findByOrderId(orderId);
    }
    
    public List<Payment> getPaymentsByUserId(Long userId) {
        return paymentRepository.findByUserId(userId);
    }
    
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
    
    @Transactional
    public Payment refundPayment(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new MicroserviceException("Payment not found"));
        
        if (payment.getStatus() != Payment.PaymentStatus.SUCCESS) {
            throw new MicroserviceException("Only successful payments can be refunded");
        }
        
        try {
            if (payment.getPaymentMethod() == Payment.PaymentMethod.STRIPE && payment.getStripeChargeId() != null) {
                // Process Stripe refund
                com.stripe.model.Refund refund = com.stripe.model.Refund.create(
                    com.stripe.param.RefundCreateParams.builder()
                        .setCharge(payment.getStripeChargeId())
                        .build()
                );
                
                if ("succeeded".equals(refund.getStatus())) {
                    payment.setStatus(Payment.PaymentStatus.REFUNDED);
                } else {
                    throw new MicroserviceException("Refund failed");
                }
            } else {
                // For non-Stripe payments, simulate refund
                payment.setStatus(Payment.PaymentStatus.REFUNDED);
            }
        } catch (StripeException e) {
            throw new MicroserviceException("Refund failed: " + e.getMessage());
        }
        
        return paymentRepository.save(payment);
    }
}
