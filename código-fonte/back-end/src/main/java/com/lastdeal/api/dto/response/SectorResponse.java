package com.lastdeal.api.dto.response;

import com.lastdeal.api.domain.model.Sector;

public class SectorResponse {

    private String id;
    private String name;

    public SectorResponse(Sector sector) {
        this.id = sector.getId();
        this.name = sector.getName();
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}