package com.engine.ecommerce_backend.domain.product;


import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductResponse> getAllProducts(){
        List<Product> products = productRepository.findAll();

        return products.stream()
                .map(product -> {
                    return new ProductResponse(product.getProductName(), product.getPrice(), product.getQuantity(), product.getImageUrl());
                })
                .toList();
    }

}
