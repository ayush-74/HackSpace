package com.backend.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.backend.dtos.LoginRequestDto;
import com.backend.dtos.LoginResponseDto;
import com.backend.dtos.RegisterRequestDto;
import com.backend.services.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody
            @Valid RegisterRequestDto dto) {

        authService.register(dto);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("User Registered Successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(
            @RequestBody
            @Valid LoginRequestDto dto) {

        return ResponseEntity.ok(
                authService.login(dto));
    }
}