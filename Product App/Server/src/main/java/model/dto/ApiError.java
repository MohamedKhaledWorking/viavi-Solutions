package model.dto;

public class ApiError {
    public String message;
    public int status;

    public ApiError() {
    }

    public ApiError(String message, int status) {
        this.message = message;
        this.status = status;
    }
}