package com.company.dto;

import com.company.entity.Contact;
import com.company.entity.ContactNote;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneId;

public record AdminNotificationResponse(
        String id,
        String type,
        String title,
        String message,
        @JsonProperty("contact_id") long contactId,
        @JsonProperty("customer_name") String customerName,
        @JsonProperty("employee_username") String employeeUsername,
        @JsonProperty("work_date") LocalDate workDate,
        @JsonProperty("created_at") OffsetDateTime createdAt
) {

    public static AdminNotificationResponse overdue(Contact contact) {
        LocalDate workDate = contact.getWorkDate();
        OffsetDateTime alertDate = workDate.plusDays(1)
                .atStartOfDay(ZoneId.of("Asia/Ho_Chi_Minh"))
                .toOffsetDateTime();
        return new AdminNotificationResponse(
                "overdue-" + contact.getId(),
                "OVERDUE",
                "Chưa bắt đầu sau 1 ngày quá hạn",
                "Trạng thái vẫn là Cần liên hệ. Vui lòng kiểm tra tiến độ với nhân viên phụ trách.",
                contact.getId(),
                contact.getCustomerName(),
                contact.getAssignedTo().getUsername(),
                workDate,
                alertDate
        );
    }

    public static AdminNotificationResponse employeeUpdate(ContactNote note) {
        Contact contact = note.getContact();
        boolean statusChange = note.getContent().startsWith("Nhân viên đã đổi trạng thái:");
        return new AdminNotificationResponse(
                "employee-update-" + note.getId(),
                "EMPLOYEE_UPDATE",
                statusChange ? "Nhân viên cập nhật trạng thái" : "Cập nhật từ nhân viên",
                note.getContent(),
                contact.getId(),
                contact.getCustomerName(),
                note.getAuthorUsername(),
                contact.getWorkDate(),
                note.getCreatedAt()
        );
    }
}
