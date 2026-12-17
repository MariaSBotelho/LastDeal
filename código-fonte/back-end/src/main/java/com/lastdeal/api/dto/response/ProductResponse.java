package com.lastdeal.api.dto.response;

import com.lastdeal.api.domain.model.Product;
import java.math.BigDecimal;
import java.time.LocalDate;

public class ProductResponse {

    private String id;
    private String name;
    private String description;
    private BigDecimal priceOld;
    private BigDecimal priceCurrent;
    private LocalDate dueDate;
    private String status;
    private String companyId;
    private String companyName;
    private String categoryId;
    private String categoryName;
    private Integer weightGrams;
    public Integer getWeightGrams() { return weightGrams; }
    public void setWeightGrams(Integer weightGrams) { this.weightGrams = weightGrams; }

    public ProductResponse() {}

    // Construtor completo com campos individuais
    public ProductResponse(String id, String name, String description, BigDecimal priceOld,
                           BigDecimal priceCurrent, LocalDate dueDate, String status,
                           String companyId, String companyName, String categoryId, String categoryName) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.priceOld = priceOld;
        this.priceCurrent = priceCurrent;
        this.dueDate = dueDate;
        this.status = status;
        this.companyId = companyId;
        this.companyName = companyName;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
    }

    // Construtor utilitário direto pela entidade Product (evita erro de construtor incompatível no Service)
    public ProductResponse(Product product) {
        if (product != null) {
            this.id = product.getId();
            this.name = product.getName();
            this.description = product.getDescription();
            this.priceOld = product.getPriceOld();
            this.priceCurrent = product.getPriceCurrent();
            this.dueDate = product.getDueDate();
            this.status = product.getStatus();
            this.weightGrams = product.getWeightGrams();
            if (product.getCompany() != null) {
                this.companyId = product.getCompany().getId();
                this.companyName = product.getCompany().getName();
            }
            if (product.getCategory() != null) {
                this.categoryId = product.getCategory().getId();
                this.categoryName = product.getCategory().getName();
            }
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public BigDecimal getPriceOld() { return priceOld; }
    public void setPriceOld(BigDecimal priceOld) { this.priceOld = priceOld; }

    public BigDecimal getPriceCurrent() { return priceCurrent; }
    public void setPriceCurrent(BigDecimal priceCurrent) { this.priceCurrent = priceCurrent; }

    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCompanyId() { return companyId; }
    public void setCompanyId(String companyId) { this.companyId = companyId; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getCategoryId() { return categoryId; }
    public void setCategoryId(String categoryId) { this.categoryId = categoryId; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
}