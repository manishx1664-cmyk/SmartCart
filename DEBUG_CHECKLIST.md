# SmartCart Debug Checklist

## Step 1: Backend - Clean Rebuild (IMPORTANT!)
The SecurityConfig changes require a clean rebuild:

```bash
cd backend
mvn clean compile
mvn spring-boot:run
```

**Watch console for:**
- ✓ Admin user created
- ✓ Sample categories created  
- ✓ Sample products created
- No errors about CategoryController or CategoryRepository

---

## Step 2: Backend - Test API Endpoints Directly

### Test Categories Endpoint
Open a new terminal and run:
```bash
curl http://localhost:8080/api/categories
```

**Expected response:**
```json
[
  {
    "categoryId": 1,
    "name": "Electronics",
    "description": null,
    "products": null
  },
  ...
]
```

### Test Products Endpoint
```bash
curl http://localhost:8080/api/products?page=0&size=100
```

**Expected response:**
```json
{
  "content": [
    {
      "productId": 1,
      "name": "Laptop Pro",
      "price": 1299.99,
      ...
    }
  ],
  "totalPages": 1,
  "totalElements": 3,
  ...
}
```

---

## Step 3: Frontend - Check Network Tab

1. Open Browser DevTools (F12)
2. Go to **Network** tab
3. Clear the network log (trash icon)
4. Go to Admin → Product Management
5. **Look for API calls:**
   - `GET /api/categories` - should return 200 status
   - `GET /api/products?size=100` - should return 200 status

**If they fail:**
- Right-click failed request → Copy as cURL
- Share that in the console

---

## Step 4: Frontend - Check Console

1. Open Browser DevTools (F12)
2. Go to **Console** tab
3. Go to Admin → Product Management
4. **Look for logs starting with:**
   - `Fetching categories...`
   - `Fetching products from /api/products...`
   - `📦 Products API Response:`
   - `Categories response:`

**Red errors?**
- Note the exact error message
- Check if it says 401 (auth) or 403 (forbidden) or 404 (not found)

---

## Step 5: Frontend - Local Storage Check

1. Open DevTools (F12)
2. Go to **Application** tab
3. Click **Local Storage** → `localhost:3000`

**Look for:**
- `jwtToken` - should have a long token string
- `currentUser` - should be JSON with email and role

---

## Common Issues & Fixes

### Categories dropdown is empty
- Check if backend is returning categories (use curl test above)
- Check Network tab - is categories API call succeeding?
- Check Console - what does "Categories response:" show?

### Products not showing after add
- Verify product was actually created (check console logs)
- Check if API returned the created product
- Check if fetchProducts() is being called after submit

### 401 Errors
- Clear LocalStorage: `localStorage.clear()` in console
- Logout and login again
- Check if token is being sent: Check Network tab → Request Headers → Authorization

### 404 Errors
- Backend might not have rebuilt with new CategoryController
- Do: `mvn clean compile && mvn spring-boot:run`

---

## Manual Test Flow

1. Backend running? (should see "Started SmartcartApplication")
2. Frontend running? (http://localhost:3000 loads)
3. Login as admin@example.com / admin123
4. See "Admin" link in navbar? (means role is correct)
5. Navigate to /admin/products
6. Console shows "Fetching categories..." and "✓ Categories fetched"?
7. Category dropdown shows Electronics, Clothing, Books?
8. Add a product → click Submit
9. Console shows product was created?
10. Product appears in list immediately?

If any step fails, note which one and check the corresponding error in console or network tab.
