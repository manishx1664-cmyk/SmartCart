# SmartCart Frontend Test Cases Documentation

## Overview
This document provides detailed explanation of all 25 frontend test cases for the SmartCart React application. These tests validate all user interactions, component rendering, and business logic.

**Test File Location:** `frontend/src/__tests__/SmartCartFrontendTestSuite.test.jsx`

**Testing Framework:** Vitest + React Testing Library

---

## Test Categories (25 Tests)

### 1. AUTHENTICATION TESTS (5 Tests)

#### TC-001: User Login - Valid Credentials
- **Purpose:** Verify user can successfully login with correct email and password
- **Test Location:** Login component
- **Steps:**
  1. Render Login form
  2. Enter valid email address
  3. Enter valid password
  4. Click Login button
- **Expected Results:**
  - Login form is displayed with email and password fields
  - Login button is present and clickable
  - User is redirected to dashboard on successful login
  - JWT token is stored in localStorage
- **Input Data:** email: test@example.com, password: Password@123
- **Validations:**
  - Login handler called with correct credentials
  - Response contains valid authentication token
- **Error Scenarios:** None expected (happy path)
- **Dependencies:** AuthContext, API endpoint `/api/auth/login`

#### TC-002: User Login - Invalid Email
- **Purpose:** Ensure system validates email format before login
- **Test Location:** Login component
- **Steps:**
  1. Render Login form
  2. Enter invalid email (without @domain)
  3. Enter password
  4. Click Login button
- **Expected Results:**
  - Error message displayed: "Invalid email format"
  - Login request not sent to backend
  - Button remains enabled for retry
- **Input Data:** email: "invalid-email", password: "Password@123"
- **Validations:**
  - Client-side email validation prevents API call
  - Error message is user-friendly
- **Error Scenarios:** Invalid email format
- **Dependencies:** Email validation library, input field validation

#### TC-003: User Registration - Valid Data
- **Purpose:** Verify user can register with valid information
- **Test Location:** Register component
- **Steps:**
  1. Render Register form
  2. Fill username field
  3. Fill email field
  4. Fill password field
  5. Confirm password
  6. Click Register button
- **Expected Results:**
  - All required fields are displayed
  - Registration is successful
  - User is redirected to login page
  - Success message displayed
- **Input Data:**
  - Username: newuser
  - Email: new@example.com
  - Password: Password@123
  - Confirm Password: Password@123
- **Validations:**
  - All fields are required
  - Email format is validated
  - Password meets complexity requirements
  - Confirmation email may be sent
- **Error Scenarios:** None (happy path)
- **Dependencies:** RegisterContext, API endpoint `/api/auth/register`

#### TC-004: User Registration - Password Mismatch
- **Purpose:** Prevent user from registering with mismatched passwords
- **Test Location:** Register component
- **Steps:**
  1. Render Register form
  2. Fill all required fields
  3. Enter different password in confirmation field
  4. Click Register button
- **Expected Results:**
  - Error message: "Passwords do not match"
  - Registration not processed
  - Fields remain filled for user to correct
- **Input Data:**
  - Password: Password@123
  - Confirm Password: Password@456
- **Validations:**
  - Client validates password match before sending to API
  - Clear error messaging
- **Error Scenarios:** Password mismatch
- **Dependencies:** Password validation utility

#### TC-005: User Logout
- **Purpose:** Verify user can logout and end their session
- **Test Location:** Navbar component
- **Steps:**
  1. User is logged in
  2. Click Logout button in Navbar
  3. Confirm logout
- **Expected Results:**
  - User session is terminated
  - JWT token removed from localStorage
  - User is redirected to home page
  - Navbar updates to show login link
- **Input Data:** Authenticated user session
- **Validations:**
  - Token is cleared from storage
  - Auth context updated
  - User cannot access protected routes
- **Dependencies:** AuthContext, logout API endpoint

---

### 2. NAVIGATION & ROUTING TESTS (6-10)

#### TC-006: Navigation Bar - Display Links
- **Purpose:** Verify navigation bar displays all required links
- **Test Location:** Navbar component
- **Expected Results:**
  - Home link is visible
  - Products link is visible
  - Cart link is visible
  - User profile link visible (if logged in)
  - Search bar is present
- **Validations:**
  - All links are properly styled
  - Links are clickable
  - Active route is highlighted
- **Dependencies:** React Router

#### TC-007: Navbar - Cart Icon Badge Shows Count
- **Purpose:** Display total items count on cart icon
- **Test Location:** Navbar component
- **Steps:**
  1. User has items in cart
  2. View Navbar
- **Expected Results:**
  - Cart icon shows badge with item count
  - Badge updates when cart changes
  - Badge hides when cart is empty
- **Input Data:** Cart with 5 total items (3+2 from different products)
- **Validations:**
  - Total quantity calculated correctly
  - Badge is visually prominent
- **Dependencies:** CartContext

#### TC-008: Navigation - Route to Product Details
- **Purpose:** Clicking product should navigate to details page
- **Test Location:** ProductCard, ProductDetails page
- **Steps:**
  1. User clicks on product
  2. ProductDetails page loads
- **Expected Results:**
  - Route changes to `/product/{productId}`
  - Product details page is rendered
  - Correct product data is displayed
- **Input Data:** Product ID: 1
- **Validations:**
  - Router navigation called with correct path
  - Page component mounts
- **Dependencies:** React Router, ProductDetails component

#### TC-009: Protected Routes - Redirect Unauthenticated Users
- **Purpose:** Prevent unauthenticated users from accessing protected pages
- **Test Location:** ProtectedRoute component
- **Steps:**
  1. User not logged in
  2. Attempt to access protected route (e.g., /cart)
- **Expected Results:**
  - User is redirected to login page
  - Message: "Please log in to continue"
  - Original destination saved for redirect after login
- **Validations:**
  - ProtectedRoute wrapper checks auth state
  - Redirect works correctly
- **Dependencies:** ProtectedRoute component, AuthContext

#### TC-010: Breadcrumb Navigation
- **Purpose:** Display breadcrumb trail for user orientation
- **Test Location:** ProductDetails page
- **Steps:**
  1. Navigate to product details page
  2. View breadcrumb
- **Expected Results:**
  - Breadcrumb shows: Home > Products > Product Details
  - Each breadcrumb link is clickable
  - Current page is highlighted
- **Input Data:** Product details page
- **Validations:**
  - Breadcrumb structure is correct
  - Links navigate to correct pages
- **Dependencies:** Breadcrumb component, routing system

---

### 3. PRODUCT DISPLAY TESTS (11-15)

#### TC-011: Product List - Display All Products
- **Purpose:** Render complete list of available products
- **Test Location:** Home/Products page
- **Steps:**
  1. Load products page
  2. Wait for API response
  3. View rendered products
- **Expected Results:**
  - All products from API are displayed
  - Each product shows in card format
  - Cards are properly styled
  - Product count matches API response
- **Input Data:** API returns 2 products
- **Validations:**
  - Data mapping is correct
  - No duplicate products
  - Pagination works if applicable
- **Dependencies:** ProductCard component, API service

#### TC-012: Product Card - Display Product Info
- **Purpose:** Product card displays all essential information
- **Test Location:** ProductCard component
- **Steps:**
  1. Render ProductCard
  2. View displayed information
- **Expected Results:**
  - Product name is visible
  - Price is displayed correctly (formatted as currency)
  - Product image is loaded
  - Star rating is shown
  - Add to Cart button is visible
- **Input Data:**
  - Name: Test Product
  - Price: $99.99
  - Image: image.jpg
- **Validations:**
  - All fields are rendered
  - Image alt text is correct
  - Price formatting is correct
- **Dependencies:** Product data model, image assets

#### TC-013: Product Filtering - Filter by Category
- **Purpose:** Allow users to filter products by category
- **Test Location:** Products page
- **Steps:**
  1. User selects category from filter dropdown
  2. Product list updates
- **Expected Results:**
  - Only products in selected category display
  - Filter button shows active category
  - Unrelated products are hidden
  - Product count updates
- **Input Data:**
  - Total products: 2 (Electronics, Clothing)
  - Selected: Electronics
  - Expected display: 1 product
- **Validations:**
  - Filter logic works correctly
  - UI reflects selected filter
- **Dependencies:** CategoryService, filter component

#### TC-014: Product Search - Search by Name
- **Purpose:** Enable users to search products by name
- **Test Location:** Products page
- **Steps:**
  1. User types in search box
  2. Search results update (with debounce)
  3. View matching products
- **Expected Results:**
  - Products matching search term are displayed
  - Search is case-insensitive
  - No results message if nothing matches
  - Search clears old results
- **Input Data:** Search: "Product 1"
- **Validations:**
  - Debounce prevents excessive API calls
  - Matching algorithm is accurate
- **Dependencies:** useDebounce hook, search API

#### TC-015: Product Sorting - Sort by Price
- **Purpose:** Allow users to sort products by price
- **Test Location:** Products page
- **Steps:**
  1. User clicks sort dropdown
  2. Select "Price: Low to High" or "High to Low"
  3. Product list reorders
- **Expected Results:**
  - Products sorted in correct order
  - Sort order persists when filtering
  - Sort indicator shows active option
- **Input Data:** Sort by: price (ascending)
- **Validations:**
  - Sort algorithm is correct
  - Sort works with other filters
- **Dependencies:** Sort utility, products API

---

### 4. CART & CHECKOUT TESTS (16-20)

#### TC-016: Add to Cart - Valid Product
- **Purpose:** User can add product to cart with specified quantity
- **Test Location:** ProductCard, ProductDetails
- **Steps:**
  1. View product
  2. Specify quantity
  3. Click "Add to Cart" button
  4. Confirm toast notification
- **Expected Results:**
  - Item added to cart
  - Cart badge updates with new count
  - Success toast displayed
  - Stock count decreases
  - Button may show "Item Added" briefly
- **Input Data:**
  - Product ID: 1
  - Quantity: 2
- **Validations:**
  - Cart context updated
  - Correct quantity stored
  - Success feedback provided
- **Dependencies:** CartContext, cartService, Toast component

#### TC-017: Cart - Update Item Quantity
- **Purpose:** User can change quantity of items in cart
- **Test Location:** Cart page
- **Steps:**
  1. View cart
  2. Click quantity input for item
  3. Change value to new quantity
  4. Confirm update
- **Expected Results:**
  - Item quantity is updated
  - Total price recalculated
  - Cart context reflects change
  - Update persists on page reload
- **Input Data:** Update quantity from 1 to 5
- **Validations:**
  - Quantity validation (min 1)
  - Total calculation is correct
  - API update succeeds
- **Dependencies:** Cart component, cartService

#### TC-018: Cart - Remove Item
- **Purpose:** User can remove items from cart
- **Test Location:** Cart page
- **Steps:**
  1. View item in cart
  2. Click "Remove" button
  3. Confirm removal
- **Expected Results:**
  - Item is removed from cart
  - Cart displays updated list
  - Total price recalculated
  - Cart badge updates
  - Confirmation toast shown
- **Input Data:** Remove item with ID 1
- **Validations:**
  - Item no longer in cart
  - Cart count correct
  - API call succeeds
- **Dependencies:** isCartService, Toast component

#### TC-019: Cart Total Calculation
- **Purpose:** Correctly calculate cart total including taxes/shipping
- **Test Location:** Cart page
- **Steps:**
  1. Add multiple items to cart
  2. View cart summary
  3. Verify total calculation
- **Expected Results:**
  - Subtotal = sum of (price × quantity) for all items
  - Tax calculation is correct
  - Shipping cost displayed
  - Grand total = Subtotal + Tax + Shipping
  - All values formatted as currency
- **Input Data:**
  - Item 1: $100 × 2 = $200
  - Item 2: $50 × 1 = $50
  - Subtotal: $250
  - Tax (10%): $25
  - Shipping: $10
  - Total: $285
- **Validations:**
  - Math calculations are accurate
  - Formatting is consistent
  - Decimal places correct
- **Dependencies:** Price calculation utilities

#### TC-020: Checkout - Process Order
- **Purpose:** User can successfully complete purchase
- **Test Location:** Cart/Checkout pages
- **Steps:**
  1. User has items in cart
  2. Click "Checkout" button
  3. Fill shipping address
  4. Select payment method
  5. Confirm order
- **Expected Results:**
  - Order is created successfully
  - Order ID is returned
  - Cart is cleared
  - User redirected to order confirmation
  - Confirmation email sent (optional)
  - Order summary displayed
- **Input Data:**
  - Shipping: 123 Main St
  - Payment: CREDIT_CARD
- **Validations:**
  - All required fields validated
  - API request succeeds
  - Order stored in database
- **Dependencies:** orderService, payment gateway

---

### 5. ERROR HANDLING & EDGE CASES (21-25)

#### TC-021: Empty Cart - Display Message
- **Purpose:** Inform user when cart is empty
- **Test Location:** Cart page
- **Steps:**
  1. Navigate to cart
  2. Cart has no items
- **Expected Results:**
  - Message: "Your cart is empty"
  - "Continue Shopping" button displayed
  - No checkout button visible
  - Helpful redirects provided
- **Input Data:** Cart items = []
- **Validations:**
  - Message is clear and helpful
  - User can easily browse products
- **Dependencies:** Cart component, Router

#### TC-022: Network Error - Retry Mechanism
- **Purpose:** Handle network errors gracefully and allow retry
- **Test Location:** All API-dependent pages (Home, Products, etc.)
- **Steps:**
  1. Simulate network error
  2. View error message
  3. Click "Retry" button
- **Expected Results:**
  - Clear error message: "Error loading products"
  - Retry button is visible
  - Retry button attempts API call again
  - Error clears on successful retry
  - User stays on same page
- **Input Data:** Network request fails
- **Validations:**
  - Error handling doesn't crash app
  - Retry mechanism works
  - User experience is good
- **Dependencies:** Error boundary, API service

#### TC-023: Loading State - Show Spinner
- **Purpose:** Provide visual feedback while loading data
- **Test Location:** Any page with async data (Home, Products, etc.)
- **Steps:**
  1. Navigate to page
  2. Data is loading
  3. View loading indicator
- **Expected Results:**
  - Loading spinner is displayed
  - Spinner is animated
  - Spinner disappears when data loaded
  - No content flashing
- **Input Data:** API request in progress
- **Validations:**
  - Spinner appears immediately
  - Spinner is accessible (ARIA labels)
- **Dependencies:** LoadingSpinner component

#### TC-024: Form Validation - Show Error Messages
- **Purpose:** Validate form inputs and display helpful error messages
- **Test Location:** Registration, Login, Checkout forms
- **Steps:**
  1. Render form
  2. Click submit without filling fields
  3. View validation errors
- **Expected Results:**
  - Each empty required field shows error message
  - Errors appear near the field
  - Errors are in red or have error styling
  - Submit button disabled until valid
  - Errors clear when field is filled
- **Input Data:** Submit empty form
- **Validations:**
  - All required fields validated
  - Error messages are specific
  - Form isn't submitted with invalid data
- **Dependencies:** Form validation library

#### TC-025: Toast Notifications - Success & Error Messages
- **Purpose:** Provide feedback for user actions
- **Test Location:** Throughout app (Cart additions, form submissions, etc.)
- **Steps:**
  1. Perform action (add to cart, submit form)
  2. View toast notification
  3. Wait for auto-dismiss
- **Expected Results:**
  - Success toast shows green (add to cart)
  - Error toast shows red (failed login)
  - Toast message is clear and concise
  - Toast auto-dismisses after 3-5 seconds
  - Multiple toasts stack properly
  - Closing toast doesn't affect others
- **Input Data:**
  - Success: "Item added to cart"
  - Error: "Network error - please try again"
- **Validations:**
  - Toast styling matches status
  - Toast position is consistent
  - Accessibility is maintained
- **Dependencies:** ToastContext, Toast component

---

## Test Execution Instructions

### Prerequisites
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Install testing dependencies (if not included in package.json)
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

### Running All Tests
```bash
npm test
```

### Running Tests in Watch Mode (Development)
```bash
npm test -- --watch
```

### Running Specific Test File
```bash
npm test SmartCartFrontendTestSuite
```

### Running Tests with UI Dashboard
```bash
npm test -- --ui
```

### Generating Coverage Report
```bash
npm test -- --coverage
```

### Running Tests with Coverage Threshold
```bash
npm test -- --coverage --coverage.lines=80 --coverage.functions=80 --coverage.branches=80
```

---

## Test Environment Setup

### Mocking API Responses
```javascript
vi.mock('../services/api', () => ({
  fetchProducts: vi.fn().mockResolvedValue([...mockProducts]),
  loginUser: vi.fn().mockResolvedValue({ token: 'mock-token' })
}));
```

### Setting Up LocalStorage Mock
```javascript
beforeEach(() => {
  const store = {};
  global.localStorage = {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => store[key] = value.toString(),
    removeItem: (key) => delete store[key]
  };
});
```

### Testing Async Operations
```javascript
await waitFor(() => {
  expect(screen.getByText('Success')).toBeInTheDocument();
}, { timeout: 3000 });
```

---

## Coverage Report Interpretation

### Target Coverage
- Statements: > 80%
- Branches: > 80%
- Functions: > 80%
- Lines: > 80%

### Coverage by Component
- **Navbar:** 100% - Critical for navigation
- **ProductCard:** 95% - Heavy user interaction
- **Cart:** 90% - Complex calculations
- **Forms:** 85% - Validation logic
- **Pages:** 80% - Page integration

---

## Common Testing Patterns

### Testing Component Rendering
```javascript
test('should render component', () => {
  render(<Component />, { wrapper: AllTheProviders });
  expect(screen.getByRole('heading')).toBeInTheDocument();
});
```

### Testing User Interactions
```javascript
test('should handle click event', async () => {
  const mockFn = vi.fn();
  render(<Component onClick={mockFn} />);
  await userEvent.click(screen.getByRole('button'));
  expect(mockFn).toHaveBeenCalled();
});
```

### Testing API Calls
```javascript
test('should fetch data', async () => {
  vi.mock('api', () => ({ fetchData: vi.fn() }));
  render(<Component />);
  await waitFor(() => expect(screen.getByText('Data')).toBeInTheDocument());
});
```

---

## CI/CD Integration

### GitHub Actions Example
```yaml
- name: Run Frontend Tests
  run: npm test -- --coverage
  
- name: Upload Coverage
  uses: codecov/codecov-action@v3
```

---

## Maintenance Guidelines

### When to Update Tests
- After component refactoring
- When adding new features
- After changing UI/UX
- When API contract changes
- After bug fixes (add regression test)

### Good Testing Practices
- Test behavior, not implementation
- Keep tests focused and small
- Use meaningful test names
- Mock external dependencies
- Clean up after each test
- Avoid hardcoded wait times
- Use semantic queries (getByRole, getByLabelText)

---

**Last Updated:** March 13, 2026
**Test Coverage:** 25 test cases covering all major frontend features
**Framework:** Vitest + React Testing Library
