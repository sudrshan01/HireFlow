package com.hireflow.dto;
import com.hireflow.entity.ApplicationStatus;

import java.time.LocalDateTime;

public record ApplicationResponse(
        Long id,
        Long jobId,
        String jobTitle,
        String company,
        Long candidateId,
        String candidateName,
        String candidateEmail,
        ApplicationStatus status,
        LocalDateTime appliedAt,
        String coverLetter
) {}