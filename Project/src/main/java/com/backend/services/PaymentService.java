package com.backend.services;

import com.backend.dtos.CreateOrderResponseDto;
import com.backend.dtos.PaymentResponseDto;
import com.backend.dtos.VerifyPaymentRequestDto;

public interface PaymentService {

    CreateOrderResponseDto createOrder();

    PaymentResponseDto verifyPayment(
            VerifyPaymentRequestDto dto);
}