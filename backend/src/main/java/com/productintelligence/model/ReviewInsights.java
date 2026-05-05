package com.productintelligence.model;

import java.util.List;

public record ReviewInsights(List<String> topNeeds, List<String> painPoints, List<String> quotes) {}
