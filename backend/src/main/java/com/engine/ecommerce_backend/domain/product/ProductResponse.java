package com.engine.ecommerce_backend.domain.product;

public record ProductResponse(
        String productName,
        double price,
        int quantity,
        String imageUrl
) {}
