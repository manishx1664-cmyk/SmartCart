package com.ecommerce.smartcart.repository;

import com.ecommerce.smartcart.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
}