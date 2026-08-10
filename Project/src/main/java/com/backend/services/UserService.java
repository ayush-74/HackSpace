package com.backend.services;

import java.util.List;

import com.backend.dtos.UpdateUserRequest;
import com.backend.dtos.UserResponseDto;

public interface UserService {

    UserResponseDto getUserById(Long userId);

    List<UserResponseDto> getAllUsers();

    UserResponseDto updateUser(
            Long userId,
            UpdateUserRequest request
    );

    void deleteUser(Long userId);
}
