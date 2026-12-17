package com.lastdeal.api.controller;

import com.lastdeal.api.dto.response.SectorResponse;
import com.lastdeal.api.service.SectorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sectors")
@CrossOrigin(origins = "http://localhost:3000")
public class SectorController {

    private final SectorService sectorService;

    public SectorController(SectorService sectorService) {
        this.sectorService = sectorService;
    }

    @GetMapping
    public ResponseEntity<List<SectorResponse>> getAllSectors() {
        List<SectorResponse> sectors = sectorService.findAll();
        return ResponseEntity.ok(sectors);
    }
}