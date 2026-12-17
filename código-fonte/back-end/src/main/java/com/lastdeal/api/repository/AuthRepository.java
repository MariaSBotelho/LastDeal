package com.lastdeal.api.repository;

import com.lastdeal.api.domain.model.Auth;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AuthRepository extends JpaRepository<Auth, String> {
    Optional<Auth> findByCredential(String credential);
    boolean existsByCredential(String credential);
}