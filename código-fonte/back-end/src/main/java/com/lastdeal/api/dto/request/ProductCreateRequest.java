package com.lastdeal.api.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;

public class ProductCreateRequest {

    private String companyId;
    private String categoryId;
    private String name;
    private String description;
    private BigDecimal priceOld;
    private BigDecimal priceCurrent;
    private LocalDate dueDate;
    private Integer weightGrams;
    public Integer getWeightGrams() { return weightGrams; }
    public void setWeightGrams(Integer weightGrams) { this.weightGrams = weightGrams; }

    public ProductCreateRequest() {}

    public String getCompanyId() { return companyId; }
    public void setCompanyId(String companyId) { this.companyId = companyId; }

    public String getCategoryId() { return categoryId; }
    public void setCategoryId(String categoryId) { this.categoryId = categoryId; }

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
}