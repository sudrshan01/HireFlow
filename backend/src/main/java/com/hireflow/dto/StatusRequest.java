package com.hireflow.dto;
import com.hireflow.entity.ApplicationStatus;
import jakarta.validation.constraints.NotNull;

public record StatusRequest(@NotNull ApplicationStatus status) {}