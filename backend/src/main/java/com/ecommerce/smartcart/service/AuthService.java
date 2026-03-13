package com.ecommerce.smartcart.service;

import com.ecommerce.smartcart.dto.JwtResponse;
import com.ecommerce.smartcart.dto.LoginRequest;
import com.ecommerce.smartcart.dto.RegisterRequest;
import com.ecommerce.smartcart.entity.Role;
import com.ecommerce.smartcart.entity.User;
import com.ecommerce.smartcart.exception.AuthenticationException;
import com.ecommerce.smartcart.exception.ResourceNotFoundException;
import com.ecommerce.smartcart.repository.UserRepository;
import com.ecommerce.smartcart.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    public JwtResponse register(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new AuthenticationException("Email already in use");
        }
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .createdAt(LocalDateTime.now())
                .build();
        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail());
        return new JwtResponse(token, "Bearer", user.getEmail(), user.getRole().name());
    }

    public JwtResponse login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (Exception ex) {
            throw new AuthenticationException("Invalid credentials");
        }
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        String token = jwtUtil.generateToken(user.getEmail());
        return new JwtResponse(token, "Bearer", user.getEmail(), user.getRole().name());
    }
}