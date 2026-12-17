package com.lastdeal.api.controller;

import com.lastdeal.api.dto.request.ProductCreateRequest;
import com.lastdeal.api.dto.response.ProductResponse;
import com.lastdeal.api.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.lastdeal.api.dto.request.ReservationRequest;
import com.lastdeal.api.dto.response.ReservationResponse;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products/public (Vitrine pública)
    @GetMapping("/public")
    public ResponseEntity<List<ProductResponse>> getPublicOffers(
            @RequestParam(required = false) String categoryId) {
        List<ProductResponse> offers = productService.findPublicOffers(categoryId);
        return ResponseEntity.ok(offers);
    }

    // GET /api/products/{id} (Detalhe do item)
    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProductById(@PathVariable String id) {
        ProductResponse product = productService.findById(id);
        return ResponseEntity.ok(product);
    }

    // GET /api/products/company/{companyId} (Alimenta o ecrã "Meus Produtos" do lojista)
    @GetMapping("/company/{companyId}")
    public ResponseEntity<List<ProductResponse>> getProductsByCompany(@PathVariable String companyId) {
        List<ProductResponse> products = productService.findByCompanyId(companyId);
        return ResponseEntity.ok(products);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> update(@PathVariable String id, @RequestBody ProductCreateRequest request) {
        return ResponseEntity.ok(productService.updateProduct(id, request));
    }

    @PatchMapping("/{id}/collected")
    public ResponseEntity<Void> collected(@PathVariable String id) { productService.markCollected(id); return ResponseEntity.noContent().build(); }

    @PatchMapping("/{id}/unpublish")
    public ResponseEntity<Void> unpublish(@PathVariable String id) { productService.unpublish(id); return ResponseEntity.noContent().build(); }

    // POST /api/products (RF03: Cadastro de Produto)
    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(@RequestBody ProductCreateRequest request) {
        ProductResponse response = productService.createProduct(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    // POST /api/products/reserve (Disparado pelo botão "Finalizar Reserva")
    @PostMapping("/reserve")
    public ResponseEntity reserveProduct(@RequestBody ReservationRequest request) {
        try {
            ReservationResponse response = productService.reserveProduct(request);
            return ResponseEntity.ok(response);
        } catch (IllegalStateException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(ex.getMessage());
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }
    }
}