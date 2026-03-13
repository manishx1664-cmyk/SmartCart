package com.ecommerce.smartcart.repository;

import com.ecommerce.smartcart.entity.Product;
import com.ecommerce.smartcart.entity.Category;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    Page<Product> findByCategory_Name(String categoryName, Pageable pageable);
}