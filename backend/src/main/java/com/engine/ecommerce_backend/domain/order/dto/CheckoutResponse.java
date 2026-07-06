package com.engine.ecommerce_backend.domain.order.dto;

public record CheckoutResponse(
        long orderId,
        String paymentMethod,
        double amount,
        String paymentToken
){}
