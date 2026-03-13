package com.ecommerce.smartcart.service;

import com.ecommerce.smartcart.entity.*;
import com.ecommerce.smartcart.exception.ResourceNotFoundException;
import com.ecommerce.smartcart.repository.OrderItemRepository;
import com.ecommerce.smartcart.repository.OrderRepository;
import com.ecommerce.smartcart.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private ProductRepository productRepository;

    public Order placeOrder(User user, Cart cart) {
        if (cart.getItems() == null || cart.getItems().isEmpty()) {
            throw new ResourceNotFoundException("Cart is empty");
        }
        Order order = Order.builder()
                .user(user)
                .orderDate(LocalDateTime.now())
                .status(OrderStatus.PENDING)
                .totalAmount(0.0)
                .build();
        order = orderRepository.save(order);

        double total = 0.0;
        for (CartItem ci : cart.getItems()) {
            Product p = productRepository.findById(ci.getProduct().getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
            OrderItem oi = OrderItem.builder()
                    .order(order)
                    .product(p)
                    .quantity(ci.getQuantity())
                    .price(p.getPrice())
                    .build();
            orderItemRepository.save(oi);
            total += p.getPrice() * ci.getQuantity();
        }
        order.setTotalAmount(total);
        order = orderRepository.save(order);
        return order;
    }

    public List<Order> getOrders(User user) {
        return orderRepository.findByUser(user);
    }

    public Order getOrderById(User user, Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        if (!order.getUser().getUserId().equals(user.getUserId())) {
            throw new ResourceNotFoundException("Order does not belong to user");
        }
        return order;
    }
}