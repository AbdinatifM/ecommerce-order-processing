package com.engine.ecommerce_backend.domain.order;

import com.engine.ecommerce_backend.domain.order.dto.CheckoutResponse;
import com.engine.ecommerce_backend.domain.order.dto.PostItems;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequestMapping("/api/checkout")
@RestController
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }


    @PostMapping()
    public ResponseEntity<CheckoutResponse> checkOut(@RequestBody PostItems postItems) {
        System.out.println(postItems);
        CheckoutResponse checkoutResponse = orderService.checkOut(postItems);
        return new ResponseEntity<>(checkoutResponse, HttpStatus.OK);
    }
}
