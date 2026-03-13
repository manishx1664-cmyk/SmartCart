package com.ecommerce.smartcart.dto;

import com.ecommerce.smartcart.entity.CartItem;
import lombok.Data;

import java.util.List;

@Data
public class CartResponse {
    private Long cartId;
    private List<CartItem> items;
    
    public CartResponse(Long cartId, List<CartItem> items) {
        this.cartId = cartId;
        this.items = items != null ? items : new java.util.ArrayList<>();
    }
}
