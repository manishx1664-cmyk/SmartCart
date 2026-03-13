package com.ecommerce.smartcart.controller;

import com.ecommerce.smartcart.dto.CartRequest;
import com.ecommerce.smartcart.dto.OrderRequest;
import com.ecommerce.smartcart.entity.Cart;
import com.ecommerce.smartcart.entity.Order;
import com.ecommerce.smartcart.entity.User;
import com.ecommerce.smartcart.service.CartService;
import com.ecommerce.smartcart.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private CartService cartService;

    @PreAuthorize("hasRole('USER')")
    @PostMapping
    public ResponseEntity<Order> placeOrder(@AuthenticationPrincipal User user) {
        Cart cart = cartService.getCartByUser(user);
        Order order = orderService.placeOrder(user, cart);
        return ResponseEntity.ok(order);
    }

    @PreAuthorize("hasRole('USER')")
    @GetMapping
    public ResponseEntity<List<Order>> listOrders(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(orderService.getOrders(user));
    }

    @PreAuthorize("hasRole('USER')")
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@AuthenticationPrincipal User user, @PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(user, id));
    }
}