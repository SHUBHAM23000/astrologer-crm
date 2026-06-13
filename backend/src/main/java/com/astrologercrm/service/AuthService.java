package com.astrologercrm.service;

import com.astrologercrm.dto.AuthResponse;
import com.astrologercrm.dto.LoginRequest;
import com.astrologercrm.dto.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}