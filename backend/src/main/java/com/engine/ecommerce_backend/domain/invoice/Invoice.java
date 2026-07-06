package com.engine.ecommerce_backend.domain.invoice;


import com.engine.ecommerce_backend.domain.order.Order;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name = "invoices")
public class Invoice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @OneToOne
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @Column(nullable = false)
    private double totalPaid;

    @Column(nullable = false)
    private String paymentProvider;

    @Column(nullable = false, unique = true)
    private String gatewayTransactionId;

    @CreationTimestamp
    private LocalDateTime issuedAt;

}
