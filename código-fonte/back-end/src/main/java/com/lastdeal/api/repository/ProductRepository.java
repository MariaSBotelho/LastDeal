package com.lastdeal.api.repository;

import com.lastdeal.api.domain.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, String> {
    
    // Lista todas as ofertas com determinado estado (ex.: 'PUBLICADO')
    List<Product> findByStatus(String status);

    // Lista ofertas com determinado estado pertencentes a uma categoria específica
    List<Product> findByStatusAndCategoryId(String status, String categoryId);

    // Lista os produtos de um comércio específico para o seu painel de gestão
    List<Product> findByCompanyId(String companyId);
}