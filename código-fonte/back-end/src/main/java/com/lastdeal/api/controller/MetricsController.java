package com.lastdeal.api.controller;

import com.lastdeal.api.repository.ProductRepository;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/metrics")
@CrossOrigin(origins = "http://localhost:3000")
public class MetricsController {
    private final ProductRepository products;
    public MetricsController(ProductRepository products) { this.products = products; }
    @GetMapping("/global")
    public Map<String, Object> global() {
        var collected = products.findByStatus("RETIRADO");
        long grams = collected.stream().mapToLong(p -> p.getWeightGrams() == null ? 0 : p.getWeightGrams()).sum();
        return Map.of("totalKgSaved", grams / 1000.0, "totalCollected", collected.size(), "measurement", "Peso dos lotes com retirada confirmada");
    }
}
