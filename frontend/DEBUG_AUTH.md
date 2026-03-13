# Authentication Debugging Guide

## Problem
When accessing http://localhost:3000/admin directly, the page shows login screen instead of admin dashboard, even after logging in.

## What was fixed:

### 1. **AuthContext.jsx** ✓
- Added console logging to track auth initialization
- Added error handling for localStorage restoration
- Improved `isAuthenticated` calculation

### 2. **Login.jsx** ✓
- Admin users now redirect to `/admin` after successful login (instead of `/`)
- Regular users still redirect to `/`

## To Debug:

1. **Open Browser DevTools (F12)**
2. **Go to Console tab**
3. **Clear localStorage:**
   ```javascript
   localStorage.clear()
   ```

4. **Refresh the page**
5. **Navigate to login page and login as admin:**
   - Email: `admin@example.com`
   - Password: `admin123`

6. **Watch the console for messages like:**
   - ✓ Login successful: admin@example.com Role: ADMIN
   - ✓ User restored from localStorage: admin@example.com Role: ADMIN

7. **Check localStorage:**
   - Open DevTools → Application → Local Storage → localhost:3000
   - You should see:
     - `jwtToken`: (a long token string)
     - `currentUser`: (JSON with email, role, token)

## Expected Flow:

1. Login → Console shows "Login successful"
2. Redirected to `/admin` automatically
3. Refresh page → Console shows "User restored from localStorage"
4. Admin Dashboard loads normally

## If still not working:

1. Check Console for error messages
2. Verify localStorage has both `jwtToken` and `currentUser`
3. Make sure backend is running and returning correct role
4. Clear cache and hard refresh (Ctrl+Shift+R)
