package com.hireflow.controller;
import com.hireflow.dto.*;
import com.hireflow.entity.ApplicationStatus;
import com.hireflow.service.ApplicationService;
import com.hireflow.service.JobService;
import com.hireflow.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService userService;
    private final JobService jobService;
    private final ApplicationService applicationService;

    @GetMapping("/stats")
    public Object stats() {
        return java.util.Map.of(
                "users", userService.getAll().size(),
                "jobs", jobService.search("", 0, 1).getTotalElements(),
                "applications", applicationService.all().size()
        );
    }

    @GetMapping("/users")
    public List<UserResponse> users() {
        return userService.getAll();
    }

    @GetMapping("/users/{id}")
    public UserResponse user(@PathVariable Long id) {
        return userService.get(id);
    }

    @PostMapping("/users")
    public UserResponse createUser(@Valid @RequestBody UserRequest request) {
        return userService.create(request);
    }

    @PutMapping("/users/{id}")
    public UserResponse updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserRequest request
    ) {
        return userService.update(id, request);
    }

    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.delete(id);
    }

    @GetMapping("/jobs")
    public List<JobResponse> jobs() {
        return jobService.search("", 0, 1000).getContent();
    }

    @GetMapping("/jobs/{id}")
    public JobResponse job(@PathVariable Long id) {
        return jobService.get(id);
    }

    @PostMapping("/jobs")
    public JobResponse createJob(
            @Valid @RequestBody JobRequest request,
            org.springframework.security.core.Authentication authentication
    ) {
        return jobService.create(request, authentication.getName());
    }

    @PutMapping("/jobs/{id}")
    public JobResponse updateJob(
            @PathVariable Long id,
            @Valid @RequestBody JobRequest request,
            org.springframework.security.core.Authentication authentication
    ) {
        return jobService.update(id, request, authentication.getName(), true);
    }

    @DeleteMapping("/jobs/{id}")
    public void deleteJob(
            @PathVariable Long id,
            org.springframework.security.core.Authentication authentication
    ) {
        jobService.delete(id, authentication.getName(), true);
    }

    @GetMapping("/applications")
    public List<ApplicationResponse> applications() {
        return applicationService.all();
    }

    @PutMapping("/applications/{id}/status")
    public ApplicationResponse status(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest request
    ) {
        return applicationService.updateStatus(id, request.status(), null, true);
    }

    @DeleteMapping("/applications/{id}")
    public void deleteApplication(@PathVariable Long id) {
        applicationService.adminDelete(id);
    }
}