package services;

import model.User;

public interface TokenService {
    String createAccessToken(User user);
    long expiresInSeconds();
}