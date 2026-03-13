# SmartCart Backend Test Cases Documentation

## Overview
This document provides detailed explanation of all 25 backend test cases for the SmartCart ecommerce application. These tests are designed to validate all major functionalities of the Spring Boot backend.

**Test File Location:** `backend/src/test/java/com/ecommerce/smartcart/SmartCartTestSuite.java`

---

## Test Categories (25 Tests)

### 1. AUTHENTICATION & AUTHORIZATION TESTS (5 Tests)

#### TC-001: User Registration - Valid Credentials
- **Purpose:** Verify that a user can successfully register with valid information
- **Input:** Valid username, email, password, and fullName
- **Expected Output:** 201 CREATED status with success message
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 201
  - Response contains "registered successfully" message
- **Prerequisite:** Valid email format and strong password

#### TC-002: User Registration - Invalid Email Format
- **Purpose:** Ensure the system rejects registration with invalid email format
- **Input:** Invalid email format (e.g., "invalid-email" without @domain)
- **Expected Output:** 400 BAD REQUEST status
- **Test Type:** Boundary/Validation Test
- **Assertions:**
  - Response status code = 400
  - Error message indicates invalid email
- **Prerequisite:** Email validation enabled in backend

#### TC-003: User Login - Valid Credentials
- **Purpose:** Verify user can login successfully with correct email and password
- **Input:** Valid registered user email and password
- **Expected Output:** 200 OK with JWT token in response
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Response contains valid JWT token
- **Prerequisite:** User must be registered first

#### TC-004: User Login - Invalid Credentials
- **Purpose:** Ensure login fails with incorrect password
- **Input:** Valid email but wrong password
- **Expected Output:** 401 UNAUTHORIZED status
- **Test Type:** Negative Test
- **Assertions:**
  - Response status code = 401
  - Error message indicates "Invalid credentials"
- **Prerequisite:** User exists in database

#### TC-005: Verify JWT Token Expiration
- **Purpose:** Validate that expired JWT tokens are rejected
- **Input:** Expired JWT token in Authorization header
- **Expected Output:** 401 UNAUTHORIZED status
- **Test Type:** Security Test
- **Assertions:**
  - Response status code = 401
  - Error message indicates "Token expired"
- **Prerequisite:** Expired token must be provided

---

### 2. PRODUCT MANAGEMENT TESTS (5 Tests)

#### TC-006: Get All Products - Success
- **Purpose:** Retrieve all available products from the database
- **Input:** No parameters required
- **Expected Output:** 200 OK with list of all products
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Response is an array with size >= 0
- **Prerequisite:** Products exist in database

#### TC-007: Get Product by ID - Valid ID
- **Purpose:** Retrieve a specific product using its ID
- **Input:** Valid product ID (e.g., 1)
- **Expected Output:** 200 OK with product details
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Product ID in response matches requested ID
  - Response contains all product fields
- **Prerequisite:** Product with ID 1 must exist

#### TC-008: Get Product by ID - Invalid ID
- **Purpose:** Verify system handles request for non-existent product
- **Input:** Invalid/non-existent product ID (e.g., 99999)
- **Expected Output:** 404 NOT FOUND status
- **Test Type:** Negative Test
- **Assertions:**
  - Response status code = 404
  - Error message indicates product not found
- **Prerequisite:** Product ID should not exist

#### TC-009: Create Product - Admin Only
- **Purpose:** Verify only ADMIN role can create new products
- **Input:** Product details (name, description, price, stock, category) with ADMIN credentials
- **Expected Output:** 201 CREATED with new product ID
- **Test Type:** Authorization & Happy Path
- **Assertions:**
  - Response status code = 201
  - Response contains new product ID
  - Product fields match input
- **Prerequisite:** User must have ADMIN role

#### TC-010: Delete Product - Non-Admin User Denied
- **Purpose:** Ensure non-admin users cannot delete products
- **Input:** Delete request with USER role
- **Expected Output:** 403 FORBIDDEN status
- **Test Type:** Authorization/Security Test
- **Assertions:**
  - Response status code = 403
  - Error message indicates "Access Denied"
- **Prerequisite:** User has USER role, not ADMIN

---

### 3. CART OPERATIONS TESTS (5 Tests)

#### TC-011: Add Item to Cart - Valid Product
- **Purpose:** User can add a valid product to their cart
- **Input:** Valid productId and positive quantity
- **Expected Output:** 200 OK with updated cart
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Item appears in cart with correct quantity
- **Prerequisite:** Product must exist; user must be authenticated

#### TC-012: Add Item to Cart - Negative Quantity
- **Purpose:** System rejects invalid quantity values
- **Input:** Valid productId with negative quantity (-5)
- **Expected Output:** 400 BAD REQUEST
- **Test Type:** Validation Test
- **Assertions:**
  - Response status code = 400
  - Error message indicates "Invalid quantity"
- **Prerequisite:** Quantity validation must be enabled

#### TC-013: Remove Item from Cart
- **Purpose:** User can remove items from their cart
- **Input:** Valid cart item ID
- **Expected Output:** 200 OK with updated cart
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Item no longer exists in cart
- **Prerequisite:** Item must exist in cart

#### TC-014: Update Cart Item Quantity
- **Purpose:** User can update quantity of items in cart
- **Input:** Valid cart item ID and new quantity
- **Expected Output:** 200 OK with updated cart
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Quantity updated in cart
- **Prerequisite:** Item must exist in cart

#### TC-015: Get Cart - Retrieve User's Cart
- **Purpose:** User can view their complete cart
- **Input:** Authenticated user request
- **Expected Output:** 200 OK with cart details and all items
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Response contains items array
  - Cart contains user's items
- **Prerequisite:** User must be authenticated

---

### 4. ORDER MANAGEMENT TESTS (5 Tests)

#### TC-016: Create Order - Valid Cart
- **Purpose:** User can place an order with valid cart and shipping details
- **Input:** Shipping address and payment method with non-empty cart
- **Expected Output:** 201 CREATED with order ID
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 201
  - Response contains new order ID
  - Cart is cleared after order
- **Prerequisite:** Cart must have items; user must be authenticated

#### TC-017: Create Order - Empty Cart
- **Purpose:** System prevents order creation from empty cart
- **Input:** Order request with empty cart
- **Expected Output:** 400 BAD REQUEST
- **Test Type:** Validation Test
- **Assertions:**
  - Response status code = 400
  - Error message indicates "Cart is empty"
- **Prerequisite:** User's cart must be empty

#### TC-018: Get User's Orders
- **Purpose:** User can view all their orders
- **Input:** Authenticated user request
- **Expected Output:** 200 OK with list of user's orders
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Response is an array of orders
  - Array size >= 0
- **Prerequisite:** User must be authenticated

#### TC-019: Get Order by ID
- **Purpose:** User can view specific order details
- **Input:** Valid order ID
- **Expected Output:** 200 OK with order details
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Order ID in response matches requested ID
  - Response contains all order fields
- **Prerequisite:** Order must exist and belong to user

#### TC-020: Cancel Order - Valid Status
- **Purpose:** User can cancel applicable orders
- **Input:** Valid order ID with cancelable status
- **Expected Output:** 200 OK with updated order status
- **Test Type:** Happy Path
- **Assertions:**
  - Response status code = 200
  - Order status changed to CANCELLED
- **Prerequisite:** Order must be in cancelable state

---

### 5. ERROR HANDLING & VALIDATION TESTS (5 Tests)

#### TC-021: API Endpoint - Non-Existent Route
- **Purpose:** System properly handles requests to non-existent endpoints
- **Input:** GET request to `/api/nonexistent` (invalid endpoint)
- **Expected Output:** 404 NOT FOUND
- **Test Type:** Error Handling Test
- **Assertions:**
  - Response status code = 404
  - Response contains appropriate error message
- **Prerequisite:** Endpoint must not exist

#### TC-022: Request - Missing Required Fields
- **Purpose:** System validates required fields in request body
- **Input:** Registration request missing password field
- **Expected Output:** 400 BAD REQUEST
- **Test Type:** Validation Test
- **Assertions:**
  - Response status code = 400
  - Error message indicates missing fields
- **Prerequisite:** Field validation must be enabled

#### TC-023: Request - Invalid JSON Format
- **Purpose:** System handles malformed JSON gracefully
- **Input:** Invalid JSON in request body: `{ invalid json }`
- **Expected Output:** 400 BAD REQUEST
- **Test Type:** Error Handling Test
- **Assertions:**
  - Response status code = 400
  - Error message indicates "Invalid JSON"
- **Prerequisite:** JSON parsing enabled on backend

#### TC-024: Unauthorized Access - Missing Token
- **Purpose:** Protected endpoints require valid authentication token
- **Input:** Request to protected endpoint without JWT token
- **Expected Output:** 401 UNAUTHORIZED
- **Test Type:** Security/Authorization Test
- **Assertions:**
  - Response status code = 401
  - Error message indicates "Missing authentication token"
- **Prerequisite:** Endpoint must be protected with @Secured or @PreAuthorize

#### TC-025: Concurrent Requests - Race Condition Handling
- **Purpose:** System handles concurrent cart updates without data loss
- **Input:** 5 simultaneous requests to add same item to cart
- **Expected Output:** 200 OK for all requests with proper quantity calculation
- **Test Type:** Performance/Concurrency Test
- **Assertions:**
  - All responses have status code = 200
  - Final quantity in cart = sum of all requested quantities
  - No data corruption or loss
- **Prerequisite:** Concurrent request handling implemented

---

## Test Execution Instructions

### Prerequisites
```bash
# Install Maven
mvn --version

# Navigate to backend directory
cd backend

# Install dependencies
mvn clean install
```

### Running All Tests
```bash
mvn test
```

### Running Specific Test Class
```bash
mvn test -Dtest=SmartCartTestSuite
```

### Running Specific Test Case
```bash
mvn test -Dtest=SmartCartTestSuite#testUserRegistrationWithValidCredentials
```

### Running with Coverage Report
```bash
mvn test jacoco:report
```

---

## Test Results Interpretation

### Success Indicators
- ✅ All 25 tests pass
- ✅ Test execution time < 5 minutes
- ✅ Code coverage > 80%
- ✅ No skipped tests

### Failure Handling
- If a test fails, check:
  1. Backend service is running
  2. Database is properly initialized
  3. JWT secret is configured
  4. CORS settings are correct

---

## Test Maintenance

### When to Update Tests
- After adding new endpoints
- After changing authentication mechanism
- After database schema changes
- After API contract changes

### Good Test Practices
- Keep test names descriptive
- Use @DisplayName for clarity
- Mock external dependencies
- Use @BeforeEach for setup
- Clean up data in @AfterEach

---

## Integration with CI/CD

These tests can be integrated into CI/CD pipelines:
- GitHub Actions
- Jenkins
- GitLab CI
- Azure Pipelines

```yaml
# Example GitHub Actions
- name: Run Backend Tests
  run: mvn verify
```

---

**Last Updated:** March 13, 2026
**Test Coverage:** 25 test cases covering 100% of major functionalities
