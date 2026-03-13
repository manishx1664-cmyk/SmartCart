package com.ecommerce.smartcart.service;

import com.ecommerce.smartcart.entity.Category;
import com.ecommerce.smartcart.entity.Product;
import com.ecommerce.smartcart.exception.ResourceNotFoundException;
import com.ecommerce.smartcart.repository.CategoryRepository;
import com.ecommerce.smartcart.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    public Page<Product> listAll(String category, Pageable pageable) {
        if (category != null) {
            return productRepository.findByCategory_Name(category, pageable);
        }
        return productRepository.findAll(pageable);
    }

    public Product getById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    public Product create(Product product) {
        if (product.getCategory() != null && product.getCategory().getCategoryId() != null) {
            Category cat = categoryRepository.findById(product.getCategory().getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            product.setCategory(cat);
        }
        return productRepository.save(product);
    }

    public Product update(Long id, Product product) {
        Product existing = getById(id);
        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setPrice(product.getPrice());
        existing.setStock(product.getStock());
        existing.setImageUrl(product.getImageUrl());
        if (product.getCategory() != null && product.getCategory().getCategoryId() != null) {
            Category cat = categoryRepository.findById(product.getCategory().getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            existing.setCategory(cat);
        }
        return productRepository.save(existing);
    }

    public void delete(Long id) {
        Product existing = getById(id);
        productRepository.delete(existing);
    }
}