package com.takibutik.service;

import com.takibutik.dto.request.AuthLoginRequest;
import com.takibutik.dto.request.AuthRegisterRequest;
import com.takibutik.dto.response.AuthResponse;
import com.takibutik.entity.Role;
import com.takibutik.entity.RoleType;
import com.takibutik.entity.User;
import com.takibutik.exception.DuplicateResourceException;
import com.takibutik.repository.RoleRepository;
import com.takibutik.repository.UserRepository;
import com.takibutik.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(AuthRegisterRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new DuplicateResourceException("Bu kullanıcı adı zaten kullanılmaktadır: " + request.username());
        }
        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Bu e-posta adresi zaten kayıtlı: " + request.email());
        }
        Role userRole = roleRepository.findByName(RoleType.USER)
                .orElseThrow(() -> new RuntimeException("USER rolü bulunamadı"));
        User user = User.builder()
                .username(request.username())
                .email(request.email())
                .passwordHash(passwordEncoder.encode(request.password()))
                .roles(Set.of(userRole))
                .build();
        User saved = userRepository.save(user);
        UserDetails userDetails = org.springframework.security.core.userdetails.User.builder()
                .username(saved.getUsername())
                .password(saved.getPasswordHash())
                .authorities(saved.getRoles().stream()
                        .map(r -> new SimpleGrantedAuthority("ROLE_" + r.getName().name()))
                        .collect(Collectors.toList()))
                .build();
        String token = jwtTokenProvider.generateToken(userDetails);
        Set<String> roles = saved.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet());
        return new AuthResponse(token, saved.getUsername(), saved.getEmail(), roles);
    }

    public AuthResponse login(AuthLoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password()));
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtTokenProvider.generateToken(userDetails);
        User user = userRepository.findByUsername(request.username())
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı"));
        Set<String> roles = user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet());
        return new AuthResponse(token, user.getUsername(), user.getEmail(), roles);
    }
}
