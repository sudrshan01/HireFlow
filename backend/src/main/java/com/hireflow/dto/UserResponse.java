package com.hireflow.dto;
import com.hireflow.entity.Role;

public record UserResponse(
        Long id,
        String name,
        String email,
        Role role,
        String skills,
        String resumeUrl,
        boolean enabled
) {}