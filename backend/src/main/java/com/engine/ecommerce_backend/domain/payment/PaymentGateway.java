package com.engine.ecommerce_backend.domain.payment;

import java.math.BigDecimal;

public interface PaymentGateway {
    PaymentProcessorResult initializePayment(BigDecimal amount, long orderId);
    boolean supports(String method);
}
