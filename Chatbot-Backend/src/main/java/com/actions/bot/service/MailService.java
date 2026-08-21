package com.actions.bot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String smtpUsername;

    @Value("${spring.mail.host:}")
    private String smtpHost;

    public MailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    private boolean isConfigured() {
        return smtpHost != null && !smtpHost.isBlank();
    }

    public void sendPasswordResetEmail(String toEmail, String resetLink) {
        if (!isConfigured()) {
            System.out.println("[MailService] SMTP not configured. Password reset link for "
                    + toEmail + ": " + resetLink);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(smtpUsername);
        message.setTo(toEmail);
        message.setSubject("Reset your Assistly password");
        message.setText(
                "We received a request to reset your Assistly password.\n\n" +
                "Click the link below to choose a new one (valid for 30 minutes):\n" +
                resetLink + "\n\n" +
                "If you didn't request this, you can safely ignore this email."
        );
        mailSender.send(message);
    }
}
