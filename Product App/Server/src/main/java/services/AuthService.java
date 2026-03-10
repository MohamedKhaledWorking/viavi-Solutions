package services;
import model.dto.LoginRequest;
import model.dto.LoginResponse;
import model.dto.SignupRequest;
import model.dto.SignupResponse;

public interface AuthService {
    SignupResponse signup(SignupRequest req);
    LoginResponse login(LoginRequest req);

}