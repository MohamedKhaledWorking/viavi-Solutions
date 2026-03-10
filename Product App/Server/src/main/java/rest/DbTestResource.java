package rest;

import io.agroal.api.AgroalDataSource;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

@Path("/api/db")
public class DbTestResource {

    @Inject
    AgroalDataSource dataSource;

    @GET
    @Path("/ping")
    @Produces(MediaType.APPLICATION_JSON)
    public String ping() {
        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement("SELECT 1");
             ResultSet rs = ps.executeQuery()) {

            rs.next();
            int value = rs.getInt(1);
            return "{\"ok\":true,\"db\":true,\"value\":" + value + "}";

        } catch (Exception e) {
            return "{\"ok\":false,\"db\":false,\"error\":\"" + e.getMessage().replace("\"", "'") + "\"}";
        }
    }
}