package com.engine.ecommerce_backend.domain.payment;


import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class PaymentService {

    private final List<PaymentGateway> gateways;

    public PaymentService(List<PaymentGateway> gateways) {
        this.gateways = gateways;
    }


    public PaymentProcessorResult process(String method, BigDecimal amount, long orderId) {
        return gateways.stream()
                .filter(gateway -> gateway.supports(method))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Unspoorted payment method"))
                .initializePayment(amount, orderId);
    }

}
