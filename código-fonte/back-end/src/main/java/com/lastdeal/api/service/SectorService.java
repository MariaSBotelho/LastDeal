package com.lastdeal.api.service;

import com.lastdeal.api.domain.model.Sector;
import com.lastdeal.api.dto.response.SectorResponse;
import com.lastdeal.api.repository.SectorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SectorService {

    private final SectorRepository sectorRepository;

    public SectorService(SectorRepository sectorRepository) {
        this.sectorRepository = sectorRepository;
    }

    @Transactional(readOnly = true)
    public List<SectorResponse> findAll() {
        return sectorRepository.findAll()
                .stream()
                .map(SectorResponse::new)
                .collect(Collectors.toList());
    }
}