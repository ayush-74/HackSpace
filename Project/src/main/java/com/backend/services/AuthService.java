package com.backend.services;

import com.backend.dtos.LoginRequestDto;
import com.backend.dtos.LoginResponseDto;
import com.backend.dtos.RegisterRequestDto;

public interface AuthService {

    void register(RegisterRequestDto dto);

    LoginResponseDto login(LoginRequestDto dto);
}