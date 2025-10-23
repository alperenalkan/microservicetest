package com.tpe.common.exception;

public class MicroserviceException extends RuntimeException {
    private final String errorCode;

    public MicroserviceException(String message) {
        super(message);
        this.errorCode = null;
    }

    public MicroserviceException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
    }

    public MicroserviceException(String message, Throwable cause) {
        super(message, cause);
        this.errorCode = null;
    }

    public MicroserviceException(String message, String errorCode, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
