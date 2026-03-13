package com.ecommerce.smartcart.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(info = @Info(title = "SmartCart API", version = "1.0", description = "E-Commerce backend"))
public class SwaggerConfig {
    // Configuration handled by springdoc-openapi-starter
}