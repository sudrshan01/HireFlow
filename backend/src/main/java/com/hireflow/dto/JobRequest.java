package com.hireflow.dto;

import jakarta.validation.constraints.NotBlank;

public record JobRequest(@NotBlank String title, @NotBlank String description, @NotBlank String company,
                         String location, String jobType, Integer minExperience, Integer maxExperience,
                         Double salaryMin, Double salaryMax, String skills) {
}
