package com.hireflow.dto;

import java.time.LocalDateTime;

public record JobResponse(
        Long id,
        String title,
        String description,
        String company,
        String location,
        String jobType,
        Integer minExperience,
        Integer maxExperience,
        Double salaryMin,
        Double salaryMax,
        String skills,
        LocalDateTime createdAt,
        Long recruiterId,
        String recruiterName
) {}