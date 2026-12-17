package com.lastdeal.api.controller;

import com.lastdeal.api.dto.response.CompanyResponse;
import com.lastdeal.api.service.CompanyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "http://localhost:3000")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    // GET /api/companies (Alimenta a secção 'Lojas Próximas' da Home)
    @GetMapping
    public ResponseEntity<List<CompanyResponse>> getActiveCompanies() {
        List<CompanyResponse> companies = companyService.findAllActive();
        return ResponseEntity.ok(companies);
    }

    // GET /api/companies/{id} (Dados detalhados do estabelecimento)
    @GetMapping("/{id}")
    public ResponseEntity<CompanyResponse> getCompanyById(@PathVariable String id) {
        CompanyResponse company = companyService.findById(id);
        return ResponseEntity.ok(company);
    }
}