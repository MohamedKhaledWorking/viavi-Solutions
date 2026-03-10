package model.dto;

public class SignupResponse {
    public Long id;
    public String email;
    public String fullName;

    public SignupResponse(Long id, String email, String fullName) {
        this.id = id;
        this.email = email;
        this.fullName = fullName;
    }
}