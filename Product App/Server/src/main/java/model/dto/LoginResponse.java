package model.dto;

public class LoginResponse {
    public String token;
    public String tokenType = "Bearer";
    public long expiresIn;

    public LoginResponse(String token, long expiresIn) {
        this.token = token;
        this.expiresIn = expiresIn;
    }
}