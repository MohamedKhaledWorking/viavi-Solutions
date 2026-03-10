package rest;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import model.dto.LoginRequest;
import model.dto.SignupRequest;
import services.AuthService;
import org.jboss.logging.Logger;
import services.InvalidCredentialsException;



@Path("/api/auth")
@Consumes(MediaType.APPLICATION_JSON)
@Produces(MediaType.APPLICATION_JSON)
public class AuthResource {

    private final AuthService authService;
    private static final Logger LOG = Logger.getLogger(AuthResource.class);


    public AuthResource(AuthService authService) {
        this.authService = authService;
    }

    @POST
    @Path("/signup")
    public Response signup(SignupRequest req) {
        try {
            return Response.status(201).entity(authService.signup(req)).build();
        } catch (IllegalArgumentException e) {
            return Response.status(400).entity(new ErrorResponse(e.getMessage())).build();
        } catch (IllegalStateException e) {
            return Response.status(409).entity(new ErrorResponse(e.getMessage())).build();
        } catch (Exception e) { // ✅ IMPORTANT: show real error
            LOG.error("Signup failed", e);
            return Response.status(500).entity(new ErrorResponse(e.getClass().getSimpleName() + ": " + e.getMessage())).build();
        }
    }
    @POST
    @Path("/login")
    public Response login(LoginRequest req) {
        try {
            return Response.ok(authService.login(req)).build();
        } catch (IllegalArgumentException e) {
            return Response.status(400).entity(new ErrorResponse(e.getMessage())).build();
        } catch (InvalidCredentialsException e) {
            return Response.status(401).entity(new ErrorResponse(e.getMessage())).build();
        }
    }

    public record ErrorResponse(String error) {}
}