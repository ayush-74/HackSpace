package com.backend.dtos;

import com.backend.entities.PaymentStatus;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponseDto {

    private Long id;

    private Double amount;

    private String orderId;

    private String paymentId;

    private PaymentStatus status;

    private String paymentMethod;

    private Long userId;
}