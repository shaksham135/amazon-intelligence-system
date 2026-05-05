package com.productintelligence.model;

public record AnalysisRequest(String url, boolean forceRefresh, Long userId) {
    public AnalysisRequest {
        if (url == null) {
            url = "";
        }
    }
}
