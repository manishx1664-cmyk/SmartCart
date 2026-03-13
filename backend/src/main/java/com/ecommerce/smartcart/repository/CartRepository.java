package com.ecommerce.smartcart.repository;

import com.ecommerce.smartcart.entity.Cart;
import com.ecommerce.smartcart.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUser(User user);
}