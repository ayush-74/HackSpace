package com.backend.services;

import java.nio.charset.StandardCharsets;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

import org.json.JSONObject;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.backend.custom_exceptions.ResourceNotFoundException;
import com.backend.dtos.CreateOrderResponseDto;
import com.backend.dtos.PaymentResponseDto;
import com.backend.dtos.VerifyPaymentRequestDto;
import com.backend.entities.Payment;
import com.backend.entities.PaymentStatus;
import com.backend.entities.User;
import com.backend.repository.PaymentRepository;
import com.backend.repository.UserRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class PaymentServiceImpl
        implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final UserRepository userRepository;
    private final RazorpayClient razorpayClient;
    private final ModelMapper modelMapper;

    @Value("${razorpay.key.id}")
    private String razorpayKey;

    @Value("${razorpay.key.secret}")
    private String razorpaySecret;

    @Value("${notes.price}")
    private Integer notesPrice;

    @Override
    public CreateOrderResponseDto createOrder() {

        try {

            Authentication authentication =
                    SecurityContextHolder
                            .getContext()
                            .getAuthentication();

            String email =
                    authentication.getName();

            User user =
                    userRepository.findByEmail(email)
                            .orElseThrow(() ->
                                    new ResourceNotFoundException(
                                            "User Not Found"));

            if (Boolean.TRUE.equals(user.getIsPremium())) {

                throw new RuntimeException(
                        "Premium already purchased.");
            }

            JSONObject options = new JSONObject();

            options.put("amount", notesPrice * 100);
            options.put("currency", "INR");
            options.put("receipt", "receipt_" + user.getId());

            Order order =
                    razorpayClient.orders.create(options);

            Payment payment = new Payment();

            payment.setUser(user);
            payment.setAmount(notesPrice.doubleValue());
            payment.setOrderId(order.get("id"));
            payment.setStatus(PaymentStatus.CREATED);

            paymentRepository.save(payment);

            return new CreateOrderResponseDto(
                    order.get("id"),
                    notesPrice * 100,
                    "INR",
                    razorpayKey);

        } catch (Exception ex) {

            throw new RuntimeException(ex.getMessage());
        }
    }

    @Override
    public PaymentResponseDto verifyPayment(
            VerifyPaymentRequestDto dto) {

        try {

            String generatedSignature =
                    generateSignature(
                            dto.getRazorpayOrderId(),
                            dto.getRazorpayPaymentId());

            if (!generatedSignature.equals(dto.getRazorpaySignature())) {
                throw new RuntimeException("Invalid Payment Signature");
            }

            Payment payment = paymentRepository
                    .findByOrderId(dto.getRazorpayOrderId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Payment Not Found"));

            // Get currently logged-in user
            Authentication authentication =
                    SecurityContextHolder
                            .getContext()
                            .getAuthentication();

            String email = authentication.getName();

            User user = userRepository
                    .findByEmail(email)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("User Not Found"));

            // Security check
            if (!payment.getUser().getId().equals(user.getId())) {
                throw new RuntimeException(
                        "You are not authorized to verify this payment");
            }

            payment.setPaymentId(dto.getRazorpayPaymentId());
            payment.setSignature(dto.getRazorpaySignature());
            payment.setStatus(PaymentStatus.SUCCESS);
            payment.setUser(user);

            user.setIsPremium(true);

            Payment savedPayment = paymentRepository.save(payment);
            userRepository.save(user);

            PaymentResponseDto response =
                    modelMapper.map(savedPayment,
                            PaymentResponseDto.class);

            response.setUserId(user.getId());

            return response;

        } catch (Exception ex) {
            throw new RuntimeException(ex.getMessage());
        }
    }

    private String generateSignature(
            String orderId,
            String paymentId)
            throws Exception {

        String payload =
                orderId + "|" + paymentId;

        Mac sha256_HMAC =
                Mac.getInstance(
                        "HmacSHA256");

        SecretKeySpec secretKey =
                new SecretKeySpec(
                        razorpaySecret.getBytes(
                                StandardCharsets.UTF_8),
                        "HmacSHA256");

        sha256_HMAC.init(secretKey);

        byte[] hash =
                sha256_HMAC.doFinal(
                        payload.getBytes(
                                StandardCharsets.UTF_8));

        StringBuilder result =
                new StringBuilder();

        for (byte b : hash) {

            result.append(
                    String.format(
                            "%02x",
                            b));
        }

        return result.toString();
    }
}