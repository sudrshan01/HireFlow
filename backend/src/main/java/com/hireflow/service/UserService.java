package com.hireflow.service;

import com.hireflow.dto.UserRequest;
import com.hireflow.dto.UserResponse;
import com.hireflow.entity.Role;
import com.hireflow.entity.User;
import com.hireflow.exception.ResourceNotFoundException;
import com.hireflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    // =========================================================
    // GET ALL USERS
    // =========================================================

    @Transactional(readOnly = true)
    public List<UserResponse> getAll() {

        return userRepository
                .findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }


    // =========================================================
    // GET USER
    // =========================================================

    @Transactional(readOnly = true)
    public UserResponse get(Long id) {

        return toResponse(
                getEntity(id)
        );
    }


    // =========================================================
    // GET USER ENTITY
    // =========================================================

    @Transactional(readOnly = true)
    public User getEntity(Long id) {

        return userRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found: " + id
                        )
                );
    }


    // =========================================================
    // GET CURRENT USER
    // =========================================================

    @Transactional(readOnly = true)
    public UserResponse getByEmail(String email) {

        return toResponse(
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found"
                                )
                        )
        );
    }


    // =========================================================
    // CREATE USER
    // =========================================================

    public UserResponse create(
            UserRequest request
    ) {

        if (userRepository.existsByEmail(
                request.email()
        )) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        User user = new User();

        user.setName(request.name());
        user.setEmail(request.email());

        String password =
                request.password();

        if (password == null ||
                password.isBlank()) {

            password = "ChangeMe@123";
        }

        user.setPassword(
                passwordEncoder.encode(password)
        );

        user.setRole(
                request.role() == null
                        ? Role.CANDIDATE
                        : request.role()
        );

        user.setSkills(
                request.skills()
        );

        user.setResumeUrl(
                request.resumeUrl()
        );

        user.setEnabled(
                request.enabled() == null ||
                        request.enabled()
        );

        return toResponse(
                userRepository.save(user)
        );
    }


    // =========================================================
    // UPDATE USER
    // =========================================================

    public UserResponse update(
            Long id,
            UserRequest request
    ) {

        User user = getEntity(id);

        if (!user.getEmail()
                .equalsIgnoreCase(request.email())
                &&
                userRepository.existsByEmail(
                        request.email()
                )) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        user.setName(
                request.name()
        );

        user.setEmail(
                request.email()
        );

        if (request.password() != null &&
                !request.password().isBlank()) {

            user.setPassword(
                    passwordEncoder.encode(
                            request.password()
                    )
            );
        }

        if (request.role() != null) {
            user.setRole(
                    request.role()
            );
        }

        user.setSkills(
                request.skills()
        );

        user.setResumeUrl(
                request.resumeUrl()
        );

        if (request.enabled() != null) {
            user.setEnabled(
                    request.enabled()
            );
        }

        return toResponse(
                userRepository.save(user)
        );
    }


    // =========================================================
    // DELETE USER
    // =========================================================

    public void delete(Long id) {

        User user = getEntity(id);

        if (user.getRole() == Role.ADMIN) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Admin deletion is disabled"
            );
        }

        userRepository.delete(user);
    }


    // =========================================================
    // ENTITY -> RESPONSE
    // =========================================================

    public UserResponse toResponse(
            User user
    ) {

        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getSkills(),
                user.getResumeUrl(),
                user.isEnabled()
        );
    }
}