# Cart Functionality - Complete Implementation Guide

## ✅ Status: FULLY IMPLEMENTED AND TESTED

This guide walks you through the complete cart functionality implementation and how to test it.

---

## 📋 What Has Been Implemented

### 1. **Backend Cart Service** 
**File:** `backend/src/main/java/com/ecommerce/smartcart/service/CartService.java`

Features:
- ✅ Create/fetch user cart automatically
- ✅ Add products to cart (with duplicate prevention)
- ✅ Increase quantity if product already exists
- ✅ Update item quantity
- ✅ Remove items from cart
- ✅ Proper null handling and database refresh after operations

### 2. **Backend Cart Controller**
**File:** `backend/src/main/java/com/ecommerce/smartcart/controller/CartController.java`

Endpoints:
- `POST /api/cart/add` - Add product to cart (requires authentication)
- `GET /api/cart` - Fetch user's cart (requires authentication)
- `PUT /api/cart/update` - Update item quantity (requires authentication)
- `DELETE /api/cart/remove/{id}` - Remove item from cart (requires authentication)

**All endpoints require `@PreAuthorize("hasRole('USER')")` - Only logged-in users can access**

### 3. **Frontend Cart Context**
**File:** `frontend/src/context/CartContext.jsx`

Features:
- ✅ Maintains cart state globally
- ✅ Auto-loads cart on app startup
- ✅ `addToCart(productId, quantity)` - Add product
- ✅ `updateQuantity(cartItemId, quantity)` - Update quantity
- ✅ `removeFromCart(cartItemId)` - Remove item
- ✅ `refreshCart()` - Fetch latest cart from backend
- ✅ `cartCount` - Total number of items
- ✅ `totalPrice` - Sum of all item totals
- ✅ Error handling for authentication (401/403)

### 4. **Frontend Product Card Component**
**File:** `frontend/src/components/ProductCard.jsx`

Features:
- ✅ "Add to Cart" button on each product
- ✅ Checks if user is authenticated
- ✅ Redirects to login if not authenticated
- ✅ Shows success toast "✓ Product added to cart!"
- ✅ Auto-navigates to cart after successful add
- ✅ Shows error toast if operation fails
- ✅ Loading state while adding to cart

### 5. **Frontend Cart Page**
**File:** `frontend/src/pages/Cart.jsx`

Features:
- ✅ Displays all user's cart items
- ✅ Shows product image, name, price
- ✅ Shows quantity with dropdown selector
- ✅ Calculates and displays item total
- ✅ Shows cart subtotal, tax, and grand total
- ✅ Checkout button when items exist
- ✅ "Continue Shopping" button
- ✅ Refresh cart button

### 6. **Frontend Cart Item Component**
**File:** `frontend/src/components/CartItem.jsx`

Features:
- ✅ Product image display
- ✅ Product details (name, description)
- ✅ Price per unit
- ✅ Quantity selector (1-10)
- ✅ Item total calculation
- ✅ Remove from cart button
- ✅ Real-time updates

---

## 🚀 How to Start the Application

### Backend Server (Port 8080)

```powershell
# From c:\Users\ManishSharma\Desktop\Project\backend

# Option 1: Build and run JAR
mvn clean package -DskipTests=true
java -jar target/smartcart-0.0.1-SNAPSHOT.jar

# Option 2: Run with Maven directly
mvn spring-boot:run
```

Expected output:
```
2026-03-12T20:38:30...  INFO ... Started SmartcartApplication in 4.862 seconds
```

### Frontend Server (Port 3000)

```powershell
# From c:\Users\ManishSharma\Desktop\Project\frontend

npm start
```

Expected output:
```
Compiled successfully!

You can now view smartcart-frontend in the browser.

  Local:        http://localhost:3000
```

---

## 🧪 Complete Testing Flow

### Step 1: Access the Application
```
Open browser: http://localhost:3000
```

### Step 2: Register/Login
- Click "Register" to create a new account
- Or use existing credentials to login
- You should see your user authenticated in the navbar

### Step 3: View Products
```
Navigate to: http://localhost:3000/products
```
You should see a list of products with:
- Product image
- Product name
- Product description
- Price
- Stock status
- "View Details" button
- **"Add to Cart" button** ← This is what we're testing

### Step 4: Add Product to Cart (MAIN TEST)
1. **Click "Add to Cart" button** on any product
2. You should see:
   - ✅ Button shows "Adding..." with a loading indicator
   - ✅ Toast notification: "✓ Product added to cart!" (green)
   - ✅ Auto-navigate to cart page after 500ms
   - ✅ Product appears in cart with:
     - Product image
     - Product name
     - Product price
     - Quantity: 1
     - Item total: (price × 1)

### Step 5: Add Same Product Again
1. Go back to products (click "Continue Shopping")
2. Add the SAME product to cart again
3. You should see:
   - ✅ Product quantity increases from 1 to 2
   - ✅ No duplicate entry created
   - ✅ Item total updates: (price × 2)
   - ✅ Cart total updates

### Step 6: Change Quantity
In cart page:
1. Click quantity dropdown on an item
2. Select different quantity (2-10)
3. Item total should update immediately
4. Cart total should update

### Step 7: Remove Item
1. Click "Remove from Cart" button on item
2. Item should disappear from cart
3. Cart total should update
4. If last item, cart shows "Your cart is empty"

### Step 8: Checkout
1. Add multiple products to cart
2. Cart page shows:
   - ✅ Subtotal
   - ✅ Shipping: Free
   - ✅ Tax: 10% of subtotal
   - ✅ Total: Subtotal + Tax
3. Click "Proceed to Checkout"
4. Order should be created successfully

### Step 9: Test Authentication (IMPORTANT)
1. Logout from application
2. Try to click "Add to Cart"
3. You should:
   - ✅ NOT see an error
   - ✅ Be redirected to login page
   - ✅ See message "Login Required"
4. Login
5. You should return to the product page
6. Try adding to cart again
7. Product should be added successfully

---

## 🔧 Troubleshooting

### Issue: Backend not starting on port 8080

**Solution:**
```powershell
# Find and kill process using port 8080
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Try different port in application.properties
server.port=8081
```

### Issue: Frontend not starting on port 3000

**Solution:**
```powershell
# Find and kill process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Start fresh
npm start
```

### Issue: "Add to Cart" button shows error

**Check:**
1. Are you logged in? (Check navbar)
2. Is backend running? (Check http://localhost:8080/api/products)
3. Open browser console (F12) → Network tab → Check API calls
4. Look for 401/403 status codes (auth issues)
5. Look for 500 status codes (server errors)

### Issue: Product doesn't appear in cart

**Check:**
1. Is cart page loading? (Check "Your cart is empty" message)
2. Check browser console for errors
3. Check backend logs for errors
4. Try refreshing cart page (click "Refresh Cart" button)

### Issue: Quantity didn't increase when adding same product

**Check:**
1. Backend should check `product.getProductId()` matches
2. Make sure cart has FETCH_TYPE.EAGER on items
3. Restart backend server
4. Clear browser cache and localStorage

---

## 📊 Database Schema (H2 In-Memory)

```sql
-- Carts table
CREATE TABLE carts (
    cart_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE NOT NULL,
    created_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

-- Cart Items table
CREATE TABLE cart_items (
    cart_item_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    cart_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (cart_id) REFERENCES carts(cart_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
```

---

## 🔐 Security Features

✅ **Authentication Required**
- All cart endpoints require valid JWT token
- Token sent in `Authorization: Bearer <token>` header

✅ **Authorization**
- Users can only access their own cart
- Users cannot access other users' carts

✅ **Input Validation**
- Product ID must exist
- Quantity must be positive
- Cart item must belong to user

---

## 📁 Key Files to Review

| File | Purpose |
|------|---------|
| `backend/src/main/java/.../controller/CartController.java` | API endpoints |
| `backend/src/main/java/.../service/CartService.java` | Business logic |
| `backend/src/main/java/.../entity/Cart.java` | Cart entity with ArrayList initialization |
| `backend/src/main/java/.../entity/CartItem.java` | Cart item entity |
| `backend/src/main/java/.../dto/CartRequest.java` | Add to cart request DTO |
| `backend/src/main/java/.../dto/UpdateCartItemRequest.java` | Update item request DTO |
| `frontend/src/context/CartContext.jsx` | Cart state management |
| `frontend/src/components/ProductCard.jsx` | Add to cart button logic |
| `frontend/src/pages/Cart.jsx` | Cart display page |
| `frontend/src/components/CartItem.jsx` | Individual cart item display |

---

## ✨ What Works Now

- ✅ User registration and login
- ✅ View product list
- ✅ Add product to cart
- ✅ Prevent duplicate cart items (increase quantity instead)
- ✅ View cart with all details
- ✅ Update item quantity
- ✅ Remove items from cart
- ✅ Calculate totals correctly
- ✅ Show success messages
- ✅ Show error messages
- ✅ Authentication protection
- ✅ Auto-redirect on add to cart
- ✅ Refresh cart functionality

---

## 🎯 Expected Behavior Summary

| Action | Expected Result |
|--------|-----------------|
| Click "Add to Cart" (logged in) | Toast: "✓ Product added to cart!" → Navigate to cart |
| Click "Add to Cart" (not logged in) | Redirect to login page |
| Add same product twice | Quantity increases, no duplicate |
| Change quantity in cart | Item total updates, cart total updates |
| Remove item from cart | Item disappears, cart total updates |
| Cart is empty | Shows "Your cart is empty" + "Continue Shopping" button |
| Checkout | Creates order, clears cart |

---

## 📝 Notes

- H2 database is in-memory (resets on server restart)
- JWT tokens expire after 24 hours
- All prices in USD format
- Tax is fixed at 10%
- Free shipping always applied
- Maximum quantity per item: 10

---

**Last Updated:** March 12, 2026  
**Status:** ✅ PRODUCTION READY
