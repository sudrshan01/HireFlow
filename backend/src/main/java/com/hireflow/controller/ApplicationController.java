package com.hireflow.controller;
import com.hireflow.dto.*;
import com.hireflow.entity.ApplicationStatus;
import com.hireflow.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService applicationService;

    @PostMapping("/candidate/jobs/{jobId}/apply")
    public ApplicationResponse apply(
            @PathVariable Long jobId,
            @RequestBody(required = false) ApplicationRequest request,
            Authentication authentication
    ) {
        return applicationService.apply(jobId, authentication.getName(), request);
    }

    @GetMapping("/candidate/applications")
    public List<ApplicationResponse> candidateApplications(Authentication authentication) {
        return applicationService.candidateApplications(authentication.getName());
    }

    @DeleteMapping("/candidate/applications/{id}")
    public void withdraw(@PathVariable Long id, Authentication authentication) {
        applicationService.deleteByCandidate(id, authentication.getName());
    }

    @GetMapping("/recruiter/applications")
    public List<ApplicationResponse> recruiterApplications(Authentication authentication) {
        return applicationService.recruiterApplications(authentication.getName());
    }

    @PutMapping("/recruiter/applications/{id}/status")
    public ApplicationResponse recruiterStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest request,
            Authentication authentication
    ) {
        return applicationService.updateStatus(
                id, request.status(), authentication.getName(), false
        );
    }
}