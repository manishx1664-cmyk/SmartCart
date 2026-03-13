package com.ecommerce.smartcart.dto;

import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {
    private List<CartRequest> items;
}