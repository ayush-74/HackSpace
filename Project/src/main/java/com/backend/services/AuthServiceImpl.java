package com.backend.services;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.backend.custom_exceptions.ResourceNotFoundException;
import com.backend.dtos.LoginRequestDto;
import com.backend.dtos.LoginResponseDto;
import com.backend.dtos.RegisterRequestDto;
import com.backend.entities.Role;
import com.backend.entities.User;
import com.backend.repository.UserRepository;
import com.backend.security.JwtService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthServiceImpl
        implements AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    private final JwtService jwtService;

    @Override
    public void register(RegisterRequestDto dto) {

        User user = new User();

        user.setName(dto.getName());
        user.setEmail(dto.getEmail());

        user.setPassword(
                passwordEncoder.encode(dto.getPassword()));

        user.setRole(Role.USER);
        user.setIsPremium(false);
        
        userRepository.save(user);
    }

    @Override
    public LoginResponseDto login(
            LoginRequestDto dto) {

        authenticationManager.authenticate(

                new UsernamePasswordAuthenticationToken(

                        dto.getEmail(),
                        dto.getPassword()

                ));

        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Invalid Credentials"));

        String token = jwtService.generateToken(user);

        return new LoginResponseDto(token,user.getId());
    }
}