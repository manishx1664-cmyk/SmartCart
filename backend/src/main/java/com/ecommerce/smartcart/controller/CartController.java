package com.ecommerce.smartcart.controller;

import com.ecommerce.smartcart.dto.CartRequest;
import com.ecommerce.smartcart.dto.CartResponse;
import com.ecommerce.smartcart.dto.UpdateCartItemRequest;
import com.ecommerce.smartcart.entity.Cart;
import com.ecommerce.smartcart.entity.User;
import com.ecommerce.smartcart.service.CartService;
import com.ecommerce.smartcart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private UserService userService;

    @PreAuthorize("hasRole('USER')")
    @PostMapping("/add")
    public ResponseEntity<CartResponse> add(@AuthenticationPrincipal User user, @Valid @RequestBody CartRequest req) {
        Cart c = cartService.addItem(user, req.getProductId(), req.getQuantity());
        return ResponseEntity.ok(new CartResponse(c.getCartId(), c.getItems()));
    }

    @PreAuthorize("hasRole('USER')")
    @GetMapping
    public ResponseEntity<CartResponse> get(@AuthenticationPrincipal User user) {
        Cart c = cartService.getCartByUser(user);
        return ResponseEntity.ok(new CartResponse(c.getCartId(), c.getItems()));
    }

    @PreAuthorize("hasRole('USER')")
    @PutMapping("/update")
    public ResponseEntity<CartResponse> update(@AuthenticationPrincipal User user,
                                       @Valid @RequestBody UpdateCartItemRequest req) {
        Cart c = cartService.updateItem(user, req.getCartItemId(), req.getQuantity());
        return ResponseEntity.ok(new CartResponse(c.getCartId(), c.getItems()));
    }

    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/remove/{id}")
    public ResponseEntity<CartResponse> remove(@AuthenticationPrincipal User user, @PathVariable("id") Long itemId) {
        Cart c = cartService.removeItem(user, itemId);
        return ResponseEntity.ok(new CartResponse(c.getCartId(), c.getItems()));
    }
}