package com.hireflow.repository;

import com.hireflow.entity.Role;
import com.hireflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email
    Optional<User> findByEmail(String email);

    // Check email already exists
    boolean existsByEmail(String email);

    // Find users by role
    List<User> findByRole(Role role);

    // Find enabled users
    List<User> findByEnabledTrue();

    // Find disabled users
    List<User> findByEnabledFalse();

    // Find users by role and enabled status
    List<User> findByRoleAndEnabled(
            Role role,
            boolean enabled
    );

    // Count users by role
    long countByRole(Role role);

    // Count enabled users
    long countByEnabledTrue();

    // Count disabled users
    long countByEnabledFalse();
}