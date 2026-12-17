package com.lastdeal.api.dto.response;

import com.lastdeal.api.domain.model.Company;

public class CompanyResponse {

    private String id;
    private String name;
    private String description;
    private String addressCep;
    private String addressStreet;
    private String addressNeighbor;
    private String addressNumber;
    private String addressCity;
    private String addressUf;
    private String addressComplement;
    private String whatsapp;
    private String website;
    private String status;

    public CompanyResponse() {}

    public CompanyResponse(Company company) {
        this.id = company.getId();
        this.name = company.getName();
        this.description = company.getDescription();
        this.addressCep = company.getAddressCep();
        this.addressStreet = company.getAddressStreet();
        this.addressNeighbor = company.getAddressNeighbor();
        this.addressNumber = company.getAddressNumber();
        this.addressCity = company.getAddressCity();
        this.addressUf = company.getAddressUf();
        this.addressComplement = company.getAddressComplement();
        this.whatsapp = company.getWhatsapp();
        this.website = company.getWebsite();
        this.status = company.getStatus();
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public String getAddressCep() { return addressCep; }
    public String getAddressStreet() { return addressStreet; }
    public String getAddressNeighbor() { return addressNeighbor; }
    public String getAddressNumber() { return addressNumber; }
    public String getAddressCity() { return addressCity; }
    public String getAddressUf() { return addressUf; }
    public String getAddressComplement() { return addressComplement; }
    public String getWhatsapp() { return whatsapp; }
    public String getWebsite() { return website; }
    public String getStatus() { return status; }
}