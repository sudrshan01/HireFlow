package com.hireflow.dto;
import com.hireflow.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record UserRequest(
        @NotBlank String name,
        @Email @NotBlank String email,
        String password,
        Role role,
        String skills,
        String resumeUrl,
        Boolean enabled
) {}