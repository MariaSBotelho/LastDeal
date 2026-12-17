package com.lastdeal.api.service;

import com.lastdeal.api.domain.model.Company;
import com.lastdeal.api.dto.response.CompanyResponse;
import com.lastdeal.api.repository.CompanyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyService(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    @Transactional(readOnly = true)
    public List<CompanyResponse> findAllActive() {
        return companyRepository.findByStatus("ATIVO")
                .stream()
                .map(CompanyResponse::new)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public CompanyResponse findById(String id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Estabelecimento não encontrado com o ID: " + id));
        return new CompanyResponse(company);
    }
}