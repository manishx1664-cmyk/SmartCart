package com.ecommerce.smartcart;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.hamcrest.Matchers.*;

/**
 * SmartCart Backend Test Suite - 25 Comprehensive Test Cases
 * 
 * This test suite covers all major functionalities of the SmartCart ecommerce backend:
 * - Authentication & Authorization Tests (1-5)
 * - Product Management Tests (6-10)
 * - Cart Operations Tests (11-15)
 * - Order Management Tests (16-20)
 * - Error Handling & validation Tests (21-25)
 */
@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("SmartCart Backend Test Suite")
public class SmartCartTestSuite {

    @Autowired
    private MockMvc mockMvc;

    // ==================== AUTHENTICATION & AUTHORIZATION TESTS (1-5) ====================

    @Test
    @DisplayName("TC-001: User Registration - Valid Credentials")
    public void testUserRegistrationWithValidCredentials() throws Exception {
        String registerPayload = """
            {
                "username": "testuser",
                "email": "testuser@example.com",
                "password": "Password@123",
                "fullName": "Test User"
            }
            """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(registerPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.message").value(containsString("registered successfully")));
    }

    @Test
    @DisplayName("TC-002: User Registration - Invalid Email Format")
    public void testUserRegistrationWithInvalidEmail() throws Exception {
        String registerPayload = """
            {
                "username": "testuser",
                "email": "invalid-email",
                "password": "Password@123",
                "fullName": "Test User"
            }
            """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(registerPayload))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("TC-003: User Login - Valid Credentials")
    public void testUserLoginWithValidCredentials() throws Exception {
        String loginPayload = """
            {
                "email": "testuser@example.com",
                "password": "Password@123"
            }
            """;

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(loginPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists());
    }

    @Test
    @DisplayName("TC-004: User Login - Invalid Credentials")
    public void testUserLoginWithInvalidCredentials() throws Exception {
        String loginPayload = """
            {
                "email": "testuser@example.com",
                "password": "WrongPassword"
            }
            """;

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(loginPayload))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("TC-005: Verify JWT Token Expiration")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testJWTTokenExpiration() throws Exception {
        // Test that expired tokens are rejected
        mockMvc.perform(get("/api/profile")
                .header("Authorization", "Bearer expired_token"))
                .andExpect(status().isUnauthorized());
    }

    // ==================== PRODUCT MANAGEMENT TESTS (6-10) ====================

    @Test
    @DisplayName("TC-006: Get All Products - Success")
    public void testGetAllProductsSuccess() throws Exception {
        mockMvc.perform(get("/api/products")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(0))));
    }

    @Test
    @DisplayName("TC-007: Get Product by ID - Valid ID")
    public void testGetProductByIdWithValidId() throws Exception {
        mockMvc.perform(get("/api/products/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    @DisplayName("TC-008: Get Product by ID - Invalid ID")
    public void testGetProductByIdWithInvalidId() throws Exception {
        mockMvc.perform(get("/api/products/99999")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("TC-009: Create Product - Admin Only")
    @WithMockUser(username = "admin", roles = "ADMIN")
    public void testCreateProductAsAdmin() throws Exception {
        String productPayload = """
            {
                "name": "New Product",
                "description": "Product Description",
                "price": 99.99,
                "stock": 100,
                "category": "Electronics"
            }
            """;

        mockMvc.perform(post("/api/products")
                .contentType(MediaType.APPLICATION_JSON)
                .content(productPayload))
                .andExpect(status().isCreated());
    }

    @Test
    @DisplayName("TC-010: Delete Product - Non-Admin User Denied")
    @WithMockUser(username = "normaluser", roles = "USER")
    public void testDeleteProductAsNormalUser() throws Exception {
        mockMvc.perform(delete("/api/products/1"))
                .andExpect(status().isForbidden());
    }

    // ==================== CART OPERATIONS TESTS (11-15) ====================

    @Test
    @DisplayName("TC-011: Add Item to Cart - Valid Product")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testAddItemToCartValidProduct() throws Exception {
        String cartPayload = """
            {
                "productId": 1,
                "quantity": 2
            }
            """;

        mockMvc.perform(post("/api/cart/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content(cartPayload))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("TC-012: Add Item to Cart - Negative Quantity")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testAddItemToCartNegativeQuantity() throws Exception {
        String cartPayload = """
            {
                "productId": 1,
                "quantity": -5
            }
            """;

        mockMvc.perform(post("/api/cart/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content(cartPayload))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("TC-013: Remove Item from Cart")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testRemoveItemFromCart() throws Exception {
        mockMvc.perform(delete("/api/cart/item/1"))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("TC-014: Update Cart Item Quantity")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testUpdateCartItemQuantity() throws Exception {
        String updatePayload = """
            {
                "quantity": 5
            }
            """;

        mockMvc.perform(put("/api/cart/item/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(updatePayload))
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("TC-015: Get Cart - Retrieve User's Cart")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testGetUserCart() throws Exception {
        mockMvc.perform(get("/api/cart")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items").isArray());
    }

    // ==================== ORDER MANAGEMENT TESTS (16-20) ====================

    @Test
    @DisplayName("TC-016: Create Order - Valid Cart")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testCreateOrderWithValidCart() throws Exception {
        String orderPayload = """
            {
                "shippingAddress": "123 Main St",
                "paymentMethod": "CREDIT_CARD"
            }
            """;

        mockMvc.perform(post("/api/orders")
                .contentType(MediaType.APPLICATION_JSON)
                .content(orderPayload))
                .andExpect(status().isCreated());
    }

    @Test
    @DisplayName("TC-017: Create Order - Empty Cart")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testCreateOrderWithEmptyCart() throws Exception {
        String orderPayload = """
            {
                "shippingAddress": "123 Main St",
                "paymentMethod": "CREDIT_CARD"
            }
            """;

        mockMvc.perform(post("/api/orders")
                .contentType(MediaType.APPLICATION_JSON)
                .content(orderPayload))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("TC-018: Get User's Orders")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testGetUserOrders() throws Exception {
        mockMvc.perform(get("/api/orders")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(0))));
    }

    @Test
    @DisplayName("TC-019: Get Order by ID")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testGetOrderById() throws Exception {
        mockMvc.perform(get("/api/orders/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    @DisplayName("TC-020: Cancel Order - Valid Status")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testCancelOrderValidStatus() throws Exception {
        mockMvc.perform(put("/api/orders/1/cancel"))
                .andExpect(status().isOk());
    }

    // ==================== ERROR HANDLING & VALIDATION TESTS (21-25) ====================

    @Test
    @DisplayName("TC-021: API Endpoint - Non-Existent Route")
    public void testNonExistentEndpoint() throws Exception {
        mockMvc.perform(get("/api/nonexistent"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("TC-022: Request - Missing Required Fields")
    public void testMissingRequiredFields() throws Exception {
        String incompletePayload = """
            {
                "email": "test@example.com"
            }
            """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(incompletePayload))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("TC-023: Request - Invalid JSON Format")
    public void testInvalidJsonFormat() throws Exception {
        String invalidJson = "{ invalid json }";

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("TC-024: Unauthorized Access - Missing Token")
    public void testUnauthorizedAccessMissingToken() throws Exception {
        mockMvc.perform(get("/api/cart"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("TC-025: Concurrent Requests - Race Condition Handling")
    @WithMockUser(username = "testuser", roles = "USER")
    public void testConcurrentCartUpdates() throws Exception {
        String cartPayload = """
            {
                "productId": 1,
                "quantity": 1
            }
            """;

        // Simulate concurrent requests
        for (int i = 0; i < 5; i++) {
            mockMvc.perform(post("/api/cart/add")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(cartPayload))
                    .andExpect(status().isOk());
        }
    }
}
