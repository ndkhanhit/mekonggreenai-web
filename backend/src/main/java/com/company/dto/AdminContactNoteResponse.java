package com.company.dto;

import com.company.entity.ContactNote;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.OffsetDateTime;

public record AdminContactNoteResponse(
        long id,
        @JsonProperty("author_username") String authorUsername,
        String content,
        @JsonProperty("created_at") OffsetDateTime createdAt
) {
    public static AdminContactNoteResponse from(ContactNote note) {
        return new AdminContactNoteResponse(note.getId(), note.getAuthorUsername(), note.getContent(), note.getCreatedAt());
    }
}
