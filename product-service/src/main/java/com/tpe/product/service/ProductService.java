package com.tpe.product.service;

import com.tpe.product.dto.ProductRequest;
import com.tpe.product.entity.Product;
import com.tpe.product.repository.ProductRepository;
import com.tpe.common.exception.MicroserviceException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    
    private static final Logger log = LoggerFactory.getLogger(ProductService.class);
    
    private final ProductRepository productRepository;
    
    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }
    
    public Product createProduct(ProductRequest request) {
        log.info("Creating new product: {}", request.getName());
        
        if (request.getSku() != null && productRepository.findBySku(request.getSku()).isPresent()) {
            log.warn("Product creation failed - SKU already exists: {}", request.getSku());
            throw new MicroserviceException("Product with SKU " + request.getSku() + " already exists");
        }
        
        Product product = new Product(
                request.getName(),
                request.getDescription(),
                request.getPrice(),
                request.getStock(),
                request.getCategory(),
                request.getBrand(),
                request.getSku()
        );
        
        product.setImages(request.getImages());
        if (request.getActive() != null) {
            product.setActive(request.getActive());
        }
        
        Product savedProduct = productRepository.save(product);
        log.info("Product created successfully - Product ID: {}, Name: {}", savedProduct.getId(), savedProduct.getName());
        
        return savedProduct;
    }
    
    public Product updateProduct(String id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new MicroserviceException("Product not found"));
        
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setCategory(request.getCategory());
        product.setImages(request.getImages());
        product.setBrand(request.getBrand());
        product.setSku(request.getSku());
        if (request.getActive() != null) {
            product.setActive(request.getActive());
        }
        product.setUpdatedAt(java.time.LocalDateTime.now());
        
        return productRepository.save(product);
    }
    
    public Product getProduct(String id) {
        log.debug("Retrieving product with ID: {}", id);
        return productRepository.findById(id)
                .orElseThrow(() -> {
                    log.warn("Product not found with ID: {}", id);
                    return new MicroserviceException("Product not found");
                });
    }
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }
    
    public List<Product> getProductsByBrand(String brand) {
        return productRepository.findByBrand(brand);
    }
    
    public List<Product> searchProducts(String name) {
        return productRepository.findByNameContainingIgnoreCase(name);
    }
    
    public void deleteProduct(String id) {
        if (!productRepository.existsById(id)) {
            throw new MicroserviceException("Product not found");
        }
        productRepository.deleteById(id);
    }
    
    public Product updateStock(String id, Integer newStock) {
        log.info("Updating stock for product ID: {} to {}", id, newStock);
        
        Product product = productRepository.findById(id)
                .orElseThrow(() -> {
                    log.warn("Product not found for stock update - Product ID: {}", id);
                    return new MicroserviceException("Product not found");
                });
        
        Integer oldStock = product.getStock();
        product.setStock(newStock);
        product.setUpdatedAt(java.time.LocalDateTime.now());
        
        Product updatedProduct = productRepository.save(product);
        log.info("Stock updated successfully - Product ID: {}, Old Stock: {}, New Stock: {}", 
                id, oldStock, newStock);
        
        return updatedProduct;
    }
}
