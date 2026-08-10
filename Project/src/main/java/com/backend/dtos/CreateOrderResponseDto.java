package com.backend.dtos;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CreateOrderResponseDto {

    private String orderId;

    private Integer amount;

    private String currency;

    private String key;
}