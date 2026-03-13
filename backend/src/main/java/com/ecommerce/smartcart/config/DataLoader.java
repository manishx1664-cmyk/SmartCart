package com.ecommerce.smartcart.config;

import com.ecommerce.smartcart.entity.Category;
import com.ecommerce.smartcart.entity.Product;
import com.ecommerce.smartcart.entity.Role;
import com.ecommerce.smartcart.entity.User;
import com.ecommerce.smartcart.repository.CategoryRepository;
import com.ecommerce.smartcart.repository.ProductRepository;
import com.ecommerce.smartcart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create admin user if not exists
        if (userRepository.findByEmail("admin@example.com").isEmpty()) {
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@example.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .createdAt(LocalDateTime.now())
                    .build();
            userRepository.save(admin);
            System.out.println("✓ Admin user created: admin@example.com / admin123");
        }

        // Create demo user if not exists
        if (userRepository.findByEmail("user@example.com").isEmpty()) {
            User user = User.builder()
                    .name("Demo User")
                    .email("user@example.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.USER)
                    .createdAt(LocalDateTime.now())
                    .build();
            userRepository.save(user);
            System.out.println("✓ Demo user created: user@example.com / password123");
        }

        // Create sample categories
        if (categoryRepository.count() == 0) {
            Category electronics = Category.builder().name("Electronics").build();
            Category clothing = Category.builder().name("Clothing").build();
            Category books = Category.builder().name("Books").build();
            categoryRepository.save(electronics);
            categoryRepository.save(clothing);
            categoryRepository.save(books);
            System.out.println("✓ Sample categories created");
        }

        // Create sample products
        if (productRepository.count() == 0) {
            Category electronics = categoryRepository.findAll().get(0);
            
            Product laptop = Product.builder()
                    .name("Laptop Pro")
                    .description("High-performance laptop for professionals")
                    .price(1299.99)
                    .stock(10)
                    .imageUrl("https://via.placeholder.com/300x300?text=Laptop+Pro")
                    .category(electronics)
                    .build();
            
            Product phone = Product.builder()
                    .name("Smart Phone X")
                    .description("Latest smartphone with amazing features")
                    .price(899.99)
                    .stock(25)
                    .imageUrl("https://via.placeholder.com/300x300?text=Smart+Phone")
                    .category(electronics)
                    .build();
            
            Product headphones = Product.builder()
                    .name("Wireless Headphones")
                    .description("Premium quality wireless headphones")
                    .price(199.99)
                    .stock(50)
                    .imageUrl("https://via.placeholder.com/300x300?text=Headphones")
                    .category(electronics)
                    .build();
            
            productRepository.save(laptop);
            productRepository.save(phone);
            productRepository.save(headphones);
            System.out.println("✓ Sample products created");
        }
    }
}
