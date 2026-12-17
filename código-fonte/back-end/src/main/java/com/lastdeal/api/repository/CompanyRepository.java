package com.lastdeal.api.repository;

import com.lastdeal.api.domain.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, String> {
    List<Company> findByStatus(String status);
    Optional<Company> findByProfileId(String profileId);
    boolean existsByCnpj(String cnpj);
}