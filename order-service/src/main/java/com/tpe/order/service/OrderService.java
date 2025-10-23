package com.tpe.order.service;

import com.tpe.order.dto.OrderRequest;
import com.tpe.order.entity.Order;
import com.tpe.order.entity.OrderItem;
import com.tpe.order.repository.OrderRepository;
import com.tpe.common.exception.MicroserviceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {
    
    private static final Logger log = LoggerFactory.getLogger(OrderService.class);
    
    private final OrderRepository orderRepository;
    private final ProductServiceClient productServiceClient;
    
    public OrderService(OrderRepository orderRepository, ProductServiceClient productServiceClient) {
        this.orderRepository = orderRepository;
        this.productServiceClient = productServiceClient;
    }
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        log.info("Creating new order for user: {}", request.getUserId());
        
        Order order = new Order();
        order.setUserId(request.getUserId());
        order.setShippingAddress(request.getShippingAddress());
        order.setNotes(request.getNotes());
        order.setStatus(Order.OrderStatus.PENDING);
        
        BigDecimal totalAmount = BigDecimal.ZERO;
        
        for (OrderRequest.OrderItemRequest itemRequest : request.getOrderItems()) {
            log.debug("Processing order item - Product ID: {}, Quantity: {}", 
                     itemRequest.getProductId(), itemRequest.getQuantity());
            
            // Get product details from product service
            ProductDto product = productServiceClient.getProduct(itemRequest.getProductId());
            log.debug("Retrieved product details: {} - Price: {}", product.getName(), product.getPrice());
            
            OrderItem orderItem = new OrderItem(
                    itemRequest.getProductId(),
                    product.getName(),
                    itemRequest.getQuantity(),
                    product.getPrice()
            );
            orderItem.setOrder(order);
            order.getOrderItems().add(orderItem);
            
            totalAmount = totalAmount.add(orderItem.getUnitPrice().multiply(BigDecimal.valueOf(orderItem.getQuantity())));
        }
        
        order.setTotalAmount(totalAmount);
        log.info("Order created successfully - Order ID: {}, Total Amount: {}", order.getId(), totalAmount);
        
        return orderRepository.save(order);
    }
    
    public Order getOrder(Long id) {
        log.debug("Retrieving order with ID: {}", id);
        return orderRepository.findById(id)
                .orElseThrow(() -> {
                    log.warn("Order not found with ID: {}", id);
                    return new MicroserviceException("Order not found");
                });
    }
    
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    public List<Order> getOrdersByStatus(Order.OrderStatus status) {
        return orderRepository.findByStatus(status);
    }
    
    @Transactional
    public Order updateOrderStatus(Long id, Order.OrderStatus status) {
        log.info("Updating order status - Order ID: {}, New Status: {}", id, status);
        
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> {
                    log.warn("Order not found for status update - Order ID: {}", id);
                    return new MicroserviceException("Order not found");
                });
        
        Order.OrderStatus oldStatus = order.getStatus();
        order.setStatus(status);
        
        log.info("Order status updated - Order ID: {}, Old Status: {}, New Status: {}", 
                id, oldStatus, status);
        
        return orderRepository.save(order);
    }
    
    @Transactional
    public void cancelOrder(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new MicroserviceException("Order not found"));
        
        if (order.getStatus() == Order.OrderStatus.DELIVERED) {
            throw new MicroserviceException("Cannot cancel a delivered order");
        }
        
        order.setStatus(Order.OrderStatus.CANCELLED);
        orderRepository.save(order);
    }
    
    // DTO for product service communication
    public static class ProductDto {
        private String id;
        private String name;
        private BigDecimal price;
        
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public BigDecimal getPrice() { return price; }
        public void setPrice(BigDecimal price) { this.price = price; }
    }
}
