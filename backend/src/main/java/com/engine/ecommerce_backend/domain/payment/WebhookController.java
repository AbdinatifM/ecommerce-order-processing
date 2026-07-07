package com.engine.ecommerce_backend.domain.payment;

import com.engine.ecommerce_backend.domain.order.OrderService;
import com.stripe.model.Event;
import com.stripe.model.EventDataObjectDeserializer;
import com.stripe.model.PaymentIntent;
import com.stripe.net.Webhook;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@RequestMapping("/api/webhook")
@RestController
public class WebhookController {
    private final OrderService orderService;

    @Value("${stripe.webhook.secret-key}")
    private String endpointSecret;

    public WebhookController(OrderService orderService) {
        this.orderService = orderService;
    }


    @PostMapping("/stripe")
    public ResponseEntity<String> handleWebhook(@RequestBody String payload, @RequestHeader("Stripe-Signature") String sigHeader) {
        Event event;
        try {
            event = Webhook.constructEvent(payload, sigHeader, this.endpointSecret);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid Signature");
        }



        if ("payment_intent.succeeded".equals(event.getType()) || "payment_intent.payment_failed".equals(event.getType())) {
            try {
                ObjectMapper mapper = new ObjectMapper();
                JsonNode webhookData = mapper.readTree(payload);
                JsonNode paymentIntentData = webhookData.get("data").get("object");

                String orderId = paymentIntentData.get("metadata").get("orderId").asText();

                if ("payment_intent.succeeded".equals(event.getType())) {
                    orderService.updateStatus(orderId, "PAID");
                } else if ("payment_intent.payment_failed".equals(event.getType())) {
                    orderService.updateStatus(orderId, "FAILED");

                }
            }  catch(ClassCastException e) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid event data");
            }

        }
        return ResponseEntity.ok("Received");
    }

}
