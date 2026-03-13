package com.ecommerce.smartcart.service;

import com.ecommerce.smartcart.entity.Category;
import com.ecommerce.smartcart.entity.Product;
import com.ecommerce.smartcart.repository.CategoryRepository;
import com.ecommerce.smartcart.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private ProductService productService;

    @BeforeEach
    void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testListAll_withoutCategory() {
        Page<Product> page = new PageImpl<>(List.of(new Product()));
        when(productRepository.findAll(any(PageRequest.class))).thenReturn(page);
        Page<Product> result = productService.listAll(null, PageRequest.of(0, 10));
        assertEquals(1, result.getTotalElements());
        verify(productRepository).findAll(any(PageRequest.class));
    }

    @Test
    void testGetById_notFound() {
        when(productRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> productService.getById(1L));
    }

    @Test
    void testCreate_withCategory() {
        Category cat = Category.builder().categoryId(2L).build();
        Product prod = Product.builder().name("A").category(cat).build();
        when(categoryRepository.findById(2L)).thenReturn(Optional.of(cat));
        when(productRepository.save(any())).thenAnswer(i -> i.getArgument(0));
        Product saved = productService.create(prod);
        assertNotNull(saved);
        verify(categoryRepository).findById(2L);
        verify(productRepository).save(any());
    }
}
