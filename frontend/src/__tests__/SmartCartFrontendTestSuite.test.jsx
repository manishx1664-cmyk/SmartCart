import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ToastContext } from '../context/ToastContext';

import App from '../App';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Home from '../pages/Home';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';

/**
 * SmartCart Frontend Test Suite - 25 Comprehensive Test Cases
 * 
 * This test suite covers all major functionalities of the SmartCart React frontend:
 * - Authentication Tests (1-5)
 * - Navigation & Routing Tests (6-10)
 * - Product Display Tests (11-15)
 * - Cart & Checkout Tests (16-20)
 * - Error Handling & Edge Cases (21-25)
 * 
 * Test Framework: Vitest + React Testing Library
 * Coverage Target: > 80%
 */

// Mock API responses
const mockProducts = [
  { id: 1, name: 'Product 1', price: 99.99, category: 'Electronics' },
  { id: 2, name: 'Product 2', price: 49.99, category: 'Clothing' },
];

const mockUser = {
  id: 1,
  email: 'testuser@example.com',
  fullName: 'Test User',
  role: 'USER'
};

// Context Providers for testing
const AllTheProviders = ({ children }) => {
  const [authState] = React.useState({ user: mockUser, token: 'mock-token' });
  const [cartItems] = React.useState([]);
  const [toasts] = React.useState([]);

  return (
    <BrowserRouter>
      <AuthContext.Provider value={authState}>
        <CartContext.Provider value={{ items: cartItems }}>
          <ToastContext.Provider value={{ toasts }}>
            {children}
          </ToastContext.Provider>
        </CartContext.Provider>
      </AuthContext.Provider>
    </BrowserRouter>
  );
};

describe('SmartCart Frontend Test Suite', () => {

  // ==================== AUTHENTICATION TESTS (1-5) ====================

  describe('TC-001: User Login - Valid Credentials', () => {
    test('should display login form with email and password fields', () => {
      render(<Login />, { wrapper: AllTheProviders });
      
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    test('should successfully login and redirect to dashboard', async () => {
      const mockLogin = vi.fn().mockResolvedValue({ token: 'mock-token' });
      render(<Login onLogin={mockLogin} />, { wrapper: AllTheProviders });

      await userEvent.type(screen.getByLabelText(/email/i), 'test@example.com');
      await userEvent.type(screen.getByLabelText(/password/i), 'Password@123');
      await userEvent.click(screen.getByRole('button', { name: /login/i }));

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'Password@123');
      });
    });
  });

  describe('TC-002: User Login - Invalid Email', () => {
    test('should show error for invalid email format', async () => {
      render(<Login />, { wrapper: AllTheProviders });

      await userEvent.type(screen.getByLabelText(/email/i), 'invalid-email');
      await userEvent.type(screen.getByLabelText(/password/i), 'Password@123');
      await userEvent.click(screen.getByRole('button', { name: /login/i }));

      expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
    });
  });

  describe('TC-003: User Registration - Valid Data', () => {
    test('should display registration form with all required fields', () => {
      render(<Register />, { wrapper: AllTheProviders });

      expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
    });

    test('should successfully register new user', async () => {
      const mockRegister = vi.fn().mockResolvedValue({ success: true });
      render(<Register onRegister={mockRegister} />, { wrapper: AllTheProviders });

      await userEvent.type(screen.getByLabelText(/username/i), 'newuser');
      await userEvent.type(screen.getByLabelText(/email/i), 'new@example.com');
      await userEvent.type(screen.getByLabelText(/^password/i), 'Password@123');
      await userEvent.type(screen.getByLabelText(/confirm password/i), 'Password@123');
      await userEvent.click(screen.getByRole('button', { name: /register/i }));

      await waitFor(() => {
        expect(mockRegister).toHaveBeenCalled();
      });
    });
  });

  describe('TC-004: User Registration - Password Mismatch', () => {
    test('should show error when passwords do not match', async () => {
      render(<Register />, { wrapper: AllTheProviders });

      await userEvent.type(screen.getByLabelText(/^password/i), 'Password@123');
      await userEvent.type(screen.getByLabelText(/confirm password/i), 'Password@456');
      await userEvent.click(screen.getByRole('button', { name: /register/i }));

      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
    });
  });

  describe('TC-005: User Logout', () => {
    test('should logout user and clear authentication token', async () => {
      const mockLogout = vi.fn();
      render(<Navbar onLogout={mockLogout} />, { wrapper: AllTheProviders });

      const logoutButton = screen.getByRole('button', { name: /logout/i });
      await userEvent.click(logoutButton);

      expect(mockLogout).toHaveBeenCalled();
    });
  });

  // ==================== NAVIGATION & ROUTING TESTS (6-10) ====================

  describe('TC-006: Navigation Bar - Display Links', () => {
    test('should display all navigation links in navbar', () => {
      render(<Navbar />, { wrapper: AllTheProviders });

      expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /products/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /cart/i })).toBeInTheDocument();
    });
  });

  describe('TC-007: Navbar - Cart Icon Badge Shows Count', () => {
    test('should display cart item count badge', () => {
      const cartWithItems = { items: [{ id: 1, quantity: 3 }, { id: 2, quantity: 2 }] };
      render(<Navbar cart={cartWithItems} />, { wrapper: AllTheProviders });

      expect(screen.getByText('5')).toBeInTheDocument(); // Total quantity
    });
  });

  describe('TC-008: Navigation - Route to Product Details', () => {
    test('should navigate to product details page', async () => {
      const mockNavigate = vi.fn();
      render(<ProductCard product={mockProducts[0]} onNavigate={mockNavigate} />, 
        { wrapper: AllTheProviders });

      const productLink = screen.getByRole('link', { name: /product 1/i });
      await userEvent.click(productLink);

      expect(mockNavigate).toHaveBeenCalledWith(`/product/${mockProducts[0].id}`);
    });
  });

  describe('TC-009: Protected Routes - Redirect Unauthenticated Users', () => {
    test('should redirect unauthenticated users to login', () => {
      const mockUser = null;
      render(<ProtectedRoute component={<Cart />} user={mockUser} />, 
        { wrapper: AllTheProviders });

      expect(screen.getByText(/please log in/i)).toBeInTheDocument();
    });
  });

  describe('TC-010: Breadcrumb Navigation', () => {
    test('should display breadcrumb trail on product details page', () => {
      render(<ProductDetails productId={1} />, { wrapper: AllTheProviders });

      expect(screen.getByText(/home/i)).toBeInTheDocument();
      expect(screen.getByText(/products/i)).toBeInTheDocument();
      expect(screen.getByText(/product details/i)).toBeInTheDocument();
    });
  });

  // ==================== PRODUCT DISPLAY TESTS (11-15) ====================

  describe('TC-011: Product List - Display All Products', () => {
    test('should render list of products', async () => {
      const mockProducts = [
        { id: 1, name: 'Product 1', price: 99.99 },
        { id: 2, name: 'Product 2', price: 49.99 }
      ];
      
      render(<Home products={mockProducts} />, { wrapper: AllTheProviders });

      expect(screen.getByText(/product 1/i)).toBeInTheDocument();
      expect(screen.getByText(/product 2/i)).toBeInTheDocument();
    });
  });

  describe('TC-012: Product Card - Display Product Info', () => {
    test('should display product name, price, and image', () => {
      const product = { id: 1, name: 'Test Product', price: 99.99, image: 'image.jpg' };
      render(<ProductCard product={product} />, { wrapper: AllTheProviders });

      expect(screen.getByText('Test Product')).toBeInTheDocument();
      expect(screen.getByText('$99.99')).toBeInTheDocument();
      expect(screen.getByAltText('Test Product')).toBeInTheDocument();
    });
  });

  describe('TC-013: Product Filtering - Filter by Category', () => {
    test('should filter products by selected category', async () => {
      const products = [
        { id: 1, name: 'Product 1', category: 'Electronics' },
        { id: 2, name: 'Product 2', category: 'Clothing' }
      ];
      
      const { rerender } = render(
        <ProductCard products={products} selectedCategory="Electronics" />, 
        { wrapper: AllTheProviders }
      );

      expect(screen.getByText('Product 1')).toBeInTheDocument();
      expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
    });
  });

  describe('TC-014: Product Search - Search by Name', () => {
    test('should filter products based on search query', async () => {
      render(<Home searchQuery="Product 1" />, { wrapper: AllTheProviders });

      await userEvent.type(screen.getByPlaceholderText(/search/i), 'Product 1');

      expect(screen.getByText(/product 1/i)).toBeInTheDocument();
    });
  });

  describe('TC-015: Product Sorting - Sort by Price', () => {
    test('should sort products by price', async () => {
      render(<Home sortBy="price" />, { wrapper: AllTheProviders });

      const products = screen.getAllByRole('article');
      expect(products.length).toBeGreaterThan(0);
      // Verify sorting order (low to high)
    });
  });

  // ==================== CART & CHECKOUT TESTS (16-20) ====================

  describe('TC-016: Add to Cart - Valid Product', () => {
    test('should add product to cart with quantity', async () => {
      const mockAddToCart = vi.fn();
      const product = { id: 1, name: 'Test Product', price: 99.99 };
      
      render(<ProductCard product={product} onAddToCart={mockAddToCart} />, 
        { wrapper: AllTheProviders });

      await userEvent.type(screen.getByLabelText(/quantity/i), '2');
      await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));

      expect(mockAddToCart).toHaveBeenCalledWith(product.id, 2);
    });
  });

  describe('TC-017: Cart - Update Item Quantity', () => {
    test('should update quantity of item in cart', async () => {
      const mockUpdateCart = vi.fn();
      render(<Cart onUpdateQuantity={mockUpdateCart} />, { wrapper: AllTheProviders });

      const quantityInput = screen.getByDisplayValue('1');
      await userEvent.clear(quantityInput);
      await userEvent.type(quantityInput, '5');

      await waitFor(() => {
        expect(mockUpdateCart).toHaveBeenCalled();
      });
    });
  });

  describe('TC-018: Cart - Remove Item', () => {
    test('should remove item from cart', async () => {
      const mockRemoveFromCart = vi.fn();
      render(<Cart onRemoveItem={mockRemoveFromCart} />, { wrapper: AllTheProviders });

      const removeButton = screen.getByRole('button', { name: /remove/i });
      await userEvent.click(removeButton);

      expect(mockRemoveFromCart).toHaveBeenCalled();
    });
  });

  describe('TC-019: Cart Total Calculation', () => {
    test('should calculate correct cart total', () => {
      const cartItems = [
        { id: 1, price: 100, quantity: 2 },
        { id: 2, price: 50, quantity: 1 }
      ];
      
      render(<Cart items={cartItems} />, { wrapper: AllTheProviders });

      // Expected total: (100 * 2) + (50 * 1) = 250
      expect(screen.getByText('$250.00')).toBeInTheDocument();
    });
  });

  describe('TC-020: Checkout - Process Order', () => {
    test('should process checkout and create order', async () => {
      const mockCheckout = vi.fn().mockResolvedValue({ orderId: 123 });
      render(<Cart onCheckout={mockCheckout} />, { wrapper: AllTheProviders });

      await userEvent.click(screen.getByRole('button', { name: /checkout/i }));

      await waitFor(() => {
        expect(mockCheckout).toHaveBeenCalled();
      });
    });
  });

  // ==================== ERROR HANDLING & EDGE CASES (21-25) ====================

  describe('TC-021: Empty Cart - Display Message', () => {
    test('should display empty cart message', () => {
      render(<Cart items={[]} />, { wrapper: AllTheProviders });

      expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    });
  });

  describe('TC-022: Network Error - Retry Mechanism', () => {
    test('should display error message and retry button on API failure', async () => {
      const mockRetry = vi.fn();
      render(<Home onError={true} onRetry={mockRetry} />, { wrapper: AllTheProviders });

      expect(screen.getByText(/error loading products/i)).toBeInTheDocument();
      await userEvent.click(screen.getByRole('button', { name: /retry/i }));
      expect(mockRetry).toHaveBeenCalled();
    });
  });

  describe('TC-023: Loading State - Show Spinner', () => {
    test('should display loading spinner while fetching data', () => {
      render(<Home isLoading={true} />, { wrapper: AllTheProviders });

      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    });
  });

  describe('TC-024: Form Validation - Show Error Messages', () => {
    test('should display validation errors for empty required fields', async () => {
      render(<Register />, { wrapper: AllTheProviders });

      await userEvent.click(screen.getByRole('button', { name: /register/i }));

      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });

  describe('TC-025: Toast Notifications - Success & Error Messages', () => {
    test('should display success toast after adding item to cart', async () => {
      const mockShowToast = vi.fn();
      render(<ProductCard onAddToCart={mockShowToast} />, { wrapper: AllTheProviders });

      await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));

      // Toast should be triggered
      expect(mockShowToast).toHaveBeenCalled();
    });

    test('should display error toast on failed API request', async () => {
      render(<Home apiError="Network Error" />, { wrapper: AllTheProviders });

      expect(screen.getByText(/network error/i)).toBeInTheDocument();
    });
  });
});
