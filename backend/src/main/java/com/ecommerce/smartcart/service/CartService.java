package com.ecommerce.smartcart.service;

import com.ecommerce.smartcart.entity.*;
import com.ecommerce.smartcart.exception.ResourceNotFoundException;
import com.ecommerce.smartcart.repository.CartItemRepository;
import com.ecommerce.smartcart.repository.CartRepository;
import com.ecommerce.smartcart.repository.ProductRepository;
import com.ecommerce.smartcart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    public Cart getCartByUser(User user) {
        return cartRepository.findByUser(user)
                .orElseGet(() -> {
                    Cart cart = Cart.builder().user(user).createdAt(LocalDateTime.now()).build();
                    return cartRepository.save(cart);
                });
    }

    public Cart addItem(User user, Long productId, Integer quantity) {
        Cart cart = getCartByUser(user);
        
        // Initialize items list if null
        if (cart.getItems() == null) {
            cart.setItems(new java.util.ArrayList<>());
        }
        
        Product prod = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        
        Optional<CartItem> optional = cart.getItems().stream()
                .filter(i -> i.getProduct().getProductId().equals(productId)).findFirst();
        
        CartItem item;
        if (optional.isPresent()) {
            item = optional.get();
            item.setQuantity(item.getQuantity() + quantity);
        } else {
            item = CartItem.builder().cart(cart).product(prod).quantity(quantity).build();
            cart.getItems().add(item);
        }
        
        cartItemRepository.save(item);
        
        // Refresh cart from database to ensure items are loaded
        return cartRepository.findById(cart.getCartId())
                .orElse(cart);
    }

    public Cart updateItem(User user, Long itemId, Integer quantity) {
        Cart cart = getCartByUser(user);
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getCartId().equals(cart.getCartId())) {
            throw new ResourceNotFoundException("Cart item does not belong to user");
        }
        item.setQuantity(quantity);
        cartItemRepository.save(item);
        // Refresh cart from database to ensure items are loaded
        return cartRepository.findById(cart.getCartId())
                .orElse(cart);
    }

    public Cart removeItem(User user, Long itemId) {
        Cart cart = getCartByUser(user);
        CartItem item = cartItemRepository.findById(itemId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        if (!item.getCart().getCartId().equals(cart.getCartId())) {
            throw new ResourceNotFoundException("Cart item does not belong to user");
        }
        cartItemRepository.delete(item);
        
        if (cart.getItems() != null) {
            cart.getItems().remove(item);
        }
        
        // Refresh cart from database to ensure items are loaded
        return cartRepository.findById(cart.getCartId())
                .orElse(cart);
    }

}