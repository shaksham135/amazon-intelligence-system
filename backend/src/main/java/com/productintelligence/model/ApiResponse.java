package com.productintelligence.model;

public record ApiResponse<T>(T data, boolean cached, String createdAt) {}
