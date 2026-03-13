package com.ecommerce.smartcart.repository;

import com.ecommerce.smartcart.entity.Order;
import com.ecommerce.smartcart.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);
}