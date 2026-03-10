package services;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import model.User;
import model.dto.LoginRequest;
import model.dto.LoginResponse;
import model.dto.SignupRequest;
import model.dto.SignupResponse;

@ApplicationScoped
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepo;
    private final PasswordHasher hasher;
    private final TokenService tokenService;


    public AuthServiceImpl(UserRepository userRepo, PasswordHasher hasher , TokenService tokenService) {
        this.userRepo = userRepo;
        this.hasher = hasher;
        this.tokenService = tokenService;
    }
    @Override
    public LoginResponse login(LoginRequest req) {
        if (req == null || isBlank(req.email) || isBlank(req.password)) {
            throw new IllegalArgumentException("Missing fields");
        }

        String email = req.email.trim().toLowerCase();
        User user = userRepo.findByEmail(email);

        if (user == null || !hasher.matches(req.password, user.passwordHash)) {
            throw new InvalidCredentialsException();
        }

        String token = tokenService.createAccessToken(user);
        return new LoginResponse(token, tokenService.expiresInSeconds());
    }


    @Override
    @Transactional
    public SignupResponse signup(SignupRequest req) {

        if (req == null || isBlank(req.email) || isBlank(req.password) || isBlank(req.name)) {
            throw new IllegalArgumentException("Missing fields");
        }

        if (!req.email.contains("@")) {
            throw new IllegalArgumentException("Invalid email");
        }

        if (req.password.length() < 8) {
            throw new IllegalArgumentException("Password must be at least 8 chars");
        }

        String email = req.email.trim().toLowerCase();
        if (userRepo.findByEmail(email) != null) {
            throw new IllegalStateException("Email already used");
        }

        User u = new User();
        u.email = email;
        u.name = req.name.trim();
        u.passwordHash = hasher.hash(req.password);

        userRepo.persist(u);

        return new SignupResponse(u.id, u.email, u.name);
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}