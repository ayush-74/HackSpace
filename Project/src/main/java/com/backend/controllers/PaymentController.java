package com.backend.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.backend.dtos.CreateOrderResponseDto;
import com.backend.dtos.PaymentResponseDto;
import com.backend.dtos.VerifyPaymentRequestDto;
import com.backend.services.PaymentService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Validated
public class PaymentController {

    private final PaymentService paymentService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping("/create-order")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<CreateOrderResponseDto> createOrder() {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(paymentService.createOrder());
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping("/verify")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<PaymentResponseDto> verifyPayment(
            @RequestBody VerifyPaymentRequestDto dto) {

        return ResponseEntity.ok(
                paymentService.verifyPayment(dto));
    }
}