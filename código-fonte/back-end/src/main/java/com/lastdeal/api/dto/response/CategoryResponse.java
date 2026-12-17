package com.lastdeal.api.dto.response;

import com.lastdeal.api.domain.model.Category;

public class CategoryResponse {

    private String id;
    private String name;
    private String description;

    public CategoryResponse() {}

    public CategoryResponse(Category category) {
        this.id = category.getId();
        this.name = category.getName();
        this.description = category.getDescription();
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
}