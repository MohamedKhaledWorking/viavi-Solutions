package services;

import io.smallrye.jwt.build.Jwt;
import jakarta.enterprise.context.ApplicationScoped;
import org.eclipse.microprofile.config.inject.ConfigProperty;

import java.util.Set;

import model.User;

@ApplicationScoped
public class JwtTokenService implements TokenService {

    @ConfigProperty(name = "smallrye.jwt.new-token.lifespan", defaultValue = "3600")
    long lifespan;

    @ConfigProperty(name = "smallrye.jwt.new-token.issuer", defaultValue = "code-with-quarkus")
    String issuer;

    @Override
    public String createAccessToken(User user) {
        // Jwt.upn(...).sign() مثال موجود في Quarkus guide :contentReference[oaicite:5]{index=5}
        return Jwt.upn(user.email)
                .issuer(issuer)
                .groups(Set.of("USER"))
                .claim("uid", user.id)
                .claim("name", user.name)
                .sign();
    }

    @Override
    public long expiresInSeconds() {
        return lifespan;
    }
}