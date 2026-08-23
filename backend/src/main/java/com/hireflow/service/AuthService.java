package com.hireflow.service;
import com.hireflow.dto.AuthResponse;
import com.hireflow.dto.LoginRequest;
import com.hireflow.dto.RegisterRequest;
import com.hireflow.dto.UserResponse;
import com.hireflow.entity.Role;
import com.hireflow.entity.User;
import com.hireflow.repository.UserRepository;
import com.hireflow.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserService userService;


    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already registered");
        }


        Role role = request.role() == null ? Role.CANDIDATE : request.role();
        if (role == Role.ADMIN) {
            throw new IllegalArgumentException("Admin registration is disabled");
        }


        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(role);
        user.setSkills(request.skills());
        user.setEnabled(true);


        userRepository.save(user);


        return new AuthResponse(
                jwtService.generate(user.getEmail()),
                userService.toResponse(user)
        );
    }


    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );


        User user = userRepository.findByEmail(request.email())
                .orElseThrow();


        return new AuthResponse(
                jwtService.generate(user.getEmail()),
                userService.toResponse(user)
        );
    }

}