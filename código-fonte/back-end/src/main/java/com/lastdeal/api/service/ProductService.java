package com.lastdeal.api.service;

import com.lastdeal.api.domain.model.Category;
import com.lastdeal.api.domain.model.Company;
import com.lastdeal.api.domain.model.Product;
import com.lastdeal.api.dto.request.ProductCreateRequest;
import com.lastdeal.api.dto.response.ProductResponse;
import com.lastdeal.api.repository.CategoryRepository;
import com.lastdeal.api.repository.CompanyRepository;
import com.lastdeal.api.repository.ProductRepository;

import com.lastdeal.api.dto.request.ReservationRequest;
import com.lastdeal.api.dto.response.ReservationResponse;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CompanyRepository companyRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, 
                          CompanyRepository companyRepository, 
                          CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.companyRepository = companyRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<ProductResponse> findPublicOffers(String categoryId) {
        List<Product> products;

        if (categoryId != null && !categoryId.isBlank()) {
            products = productRepository.findByStatusAndCategoryId("PUBLICADO", categoryId);
        } else {
            products = productRepository.findByStatus("PUBLICADO");
        }

        return products.stream()
                .map(ProductResponse::new)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProductResponse findById(String id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado com o ID: " + id));
        return new ProductResponse(product);
    }

    // Listar todos os produtos de uma loja para o ecrã "Meus Produtos"
    @Transactional(readOnly = true)
    public List<ProductResponse> findByCompanyId(String companyId) {
        return productRepository.findByCompanyId(companyId)
                .stream()
                .map(ProductResponse::new)
                .collect(Collectors.toList());
    }

    

    // RF03: Registar nova oferta excedente
    @Transactional
    public ProductResponse createProduct(ProductCreateRequest request) {
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Empresa não encontrada com ID: " + request.getCompanyId()));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Categoria não encontrada com ID: " + request.getCategoryId()));

        Product product = new Product();
        // Gera um ID simples e legível no formato PRD-UUID
        product.setId("PRD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        product.setCompany(company);
        product.setCategory(category);
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPriceOld(request.getPriceOld());
        product.setPriceCurrent(request.getPriceCurrent());
        product.setDueDate(request.getDueDate());
        if (request.getWeightGrams() == null || request.getWeightGrams() <= 0) throw new IllegalArgumentException("Informe o peso do lote em gramas.");
        product.setWeightGrams(request.getWeightGrams());
        product.setStatus("PUBLICADO"); // Nasce como publicado para exibição imediata

        Product savedProduct = productRepository.save(product);
        return new ProductResponse(savedProduct);
    }

    @Transactional
    public ProductResponse updateProduct(String id, ProductCreateRequest request) {
        Product p = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Produto não encontrado"));
        if (!"PUBLICADO".equals(p.getStatus()) && !"INATIVO".equals(p.getStatus()))
            throw new IllegalStateException("Produtos reservados ou retirados não podem ser editados.");
        if (!p.getCompany().getId().equals(request.getCompanyId())) throw new IllegalArgumentException("Estabelecimento inválido.");
        Category c = categoryRepository.findById(request.getCategoryId()).orElseThrow(() -> new RuntimeException("Categoria não encontrada"));
        p.setCategory(c); p.setName(request.getName()); p.setDescription(request.getDescription());
        p.setPriceOld(request.getPriceOld()); p.setPriceCurrent(request.getPriceCurrent());
        p.setDueDate(request.getDueDate()); p.setWeightGrams(request.getWeightGrams());
        return new ProductResponse(productRepository.save(p));
    }

    @Transactional
    public void markCollected(String id) {
        Product p = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Produto não encontrado"));
        if (!"RESERVADO".equals(p.getStatus())) throw new IllegalStateException("Somente produtos reservados podem ser retirados.");
        p.setStatus("RETIRADO"); productRepository.save(p);
    }

    @Transactional
    public void unpublish(String id) {
        Product p = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Produto não encontrado"));
        if ("PUBLICADO".equals(p.getStatus())) { p.setStatus("INATIVO"); productRepository.save(p); }
    }

    @Transactional
    public ReservationResponse reserveProduct(ReservationRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Produto não encontrado com o ID: " + request.getProductId()));

        if (!"PUBLICADO".equalsIgnoreCase(product.getStatus())) {
            throw new IllegalStateException("Este item já não se encontra disponível para reserva.");
        }

        // Transição de estado: sai da vitrine pública
        product.setStatus("RESERVADO");
        productRepository.save(product);

        // Monta o endereço completo do estabelecimento
        String pickupAddress = String.format("%s, %s - %s, %s - CEP: %s",
                product.getCompany().getAddressStreet(),
                product.getCompany().getAddressNumber(),
                product.getCompany().getAddressNeighbor(),
                product.getCompany().getAddressCity(),
                product.getCompany().getAddressCep()
        );

        // Gera um código alfanumérico curto de reserva (ex: RES-7F3A2B)
        String reservationCode = "RES-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        LocalDateTime expiresAt = LocalDateTime.now().plusHours(2);

        return new ReservationResponse(
                reservationCode,
                product.getName(),
                product.getPriceCurrent(),
                product.getCompany().getName(),
                pickupAddress,
                expiresAt
        );
    }
}