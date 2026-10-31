package com.company.exception;

/**
 * Ném ra khi không tìm thấy tài nguyên; được map thành HTTP 404 bởi {@link GlobalExceptionHandler}.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String resource, Object id) {
        super(resource + " với id " + id + " không tồn tại");
    }
}
