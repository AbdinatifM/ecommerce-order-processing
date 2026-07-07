package com.engine.ecommerce_backend.domain.payment;

import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import com.stripe.param.PaymentIntentCreateParams;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@Component
public class StripePayment implements PaymentGateway {


    @Value("${stripe.api.secret-key}")
    private String stripeSecretKey;

    @PostConstruct
    public void init(){
        Stripe.apiKey = stripeSecretKey;
    }

    @Override
    public PaymentProcessorResult initializePayment(BigDecimal amount, long orderId) {
        System.out.println(amount);
        long amountInCents = amount.multiply(BigDecimal.valueOf(100)).longValue();

        Map<String, String> metadata = new HashMap<>();
        metadata.put("orderId", String.valueOf(orderId));

        PaymentIntentCreateParams params = PaymentIntentCreateParams.builder()
                .setAmount(amountInCents)
                .setCurrency("usd")
                .setAutomaticPaymentMethods(
                        PaymentIntentCreateParams.AutomaticPaymentMethods.builder()
                                .setEnabled(true)
                                .build()
                )
                .putAllMetadata(metadata)
                .build();

        try {
            PaymentIntent paymentIntent = PaymentIntent.create(params);

            return new PaymentProcessorResult(paymentIntent.getClientSecret());
        } catch (StripeException e) {
            throw new RuntimeException("Failed to initalize Stripe payment for OrderId: " + orderId, e);
        }
    }

    @Override
    public boolean supports(String method) {
        return "STRIPE".equalsIgnoreCase(method);
    }
}
