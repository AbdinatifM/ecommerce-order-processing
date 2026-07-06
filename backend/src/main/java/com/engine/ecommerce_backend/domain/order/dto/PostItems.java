package com.engine.ecommerce_backend.domain.order.dto;

import java.util.List;

public record PostItems(
    String paymentMethod,
    String guestEmail,
    List<Item> items
){}
