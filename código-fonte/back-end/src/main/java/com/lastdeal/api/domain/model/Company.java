package com.lastdeal.api.domain.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tb_company")
public class Company {

    @Id
    @Column(length = 36, columnDefinition = "CHAR(36)")
    private String id;

    @Column(name = "profile_id", length = 36, nullable = false, unique = true, columnDefinition = "CHAR(36)")
    private String profileId;

    @Column(name = "sector_id", length = 36, nullable = false, columnDefinition = "CHAR(36)")
    private String sectorId;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "address_cep", nullable = false, length = 9)
    private String addressCep;

    @Column(name = "address_street", nullable = false, length = 150)
    private String addressStreet;

    @Column(name = "address_neighbor", nullable = false, length = 100)
    private String addressNeighbor;

    @Column(name = "address_number", nullable = false, length = 20)
    private String addressNumber;

    @Column(name = "address_city", nullable = false, length = 100)
    private String addressCity;

    @Column(name = "address_uf", nullable = false, columnDefinition = "CHAR(2)")
    private String addressUf;

    @Column(name = "address_complement", length = 100)
    private String addressComplement;

    @Column(nullable = false, unique = true, length = 18)
    private String cnpj;

    @Column(length = 20)
    private String whatsapp;

    @Column(length = 255)
    private String website;

    @Column(nullable = false, length = 50)
    private String status;

    public void setCnpj(String cnpj) { this.cnpj = cnpj; }

    public Company() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getAddressCep() {
        return addressCep;
    }

    public void setAddressCep(String addressCep) {
        this.addressCep = addressCep;
    }

    public String getAddressStreet() {
        return addressStreet;
    }

    public void setAddressStreet(String addressStreet) {
        this.addressStreet = addressStreet;
    }

    public String getAddressNeighbor() {
        return addressNeighbor;
    }

    public void setAddressNeighbor(String addressNeighbor) {
        this.addressNeighbor = addressNeighbor;
    }

    public String getAddressNumber() {
        return addressNumber;
    }

    public void setAddressNumber(String addressNumber) {
        this.addressNumber = addressNumber;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAddressCity() {
        return addressCity;
    }

    public void setAddressCity(String addressCity) {
        this.addressCity = addressCity;
    }

    public String getAddressUf() {
        return addressUf;
    }

    public void setAddressUf(String addressUf) {
        this.addressUf = addressUf;
    }

    public String getAddressComplement() {
        return addressComplement;
    }

    public void setAddressComplement(String addressComplement) {
        this.addressComplement = addressComplement;
    }

    public String getWhatsapp() {
        return whatsapp;
    }

    public void setWhatsapp(String whatsapp) {
        this.whatsapp = whatsapp;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public String getProfileId() {
        return profileId;
    }

    public void setProfileId(String profileId) {
        this.profileId = profileId;
    }

    public String getSectorId() {
        return sectorId;
    }

    public void setSectorId(String sectorId) {
        this.sectorId = sectorId;
    }
}