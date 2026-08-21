package com.actions.bot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class OpenAIService {

    private static final String GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

    @Value("${groq.api.key:}")
    private String groqApiKey;

    @Value("${groq.model:llama-3.3-70b-versatile}")
    private String groqModel;

    private final RestTemplate restTemplate = new RestTemplate();

    private static final String SYSTEM_PROMPT =
            "You are Assistly, a friendly and knowledgeable chat assistant. " +
            "Answer clearly and concisely, in plain conversational language. " +
            "Keep replies focused - a few sentences unless the user's question " +
            "genuinely needs more.";

    public String getChatResponse(String userMessage) {
        if (userMessage == null || userMessage.isBlank()) {
            return "Please ask something so I can help!";
        }

        if (groqApiKey == null || groqApiKey.isBlank()) {
            return "The chat assistant isn't fully configured yet - GROQ_API_KEY is missing on the server.";
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(groqApiKey);

            Map<String, Object> body = Map.of(
                    "model", groqModel,
                    "messages", List.of(
                            Map.of("role", "system", "content", SYSTEM_PROMPT),
                            Map.of("role", "user", "content", userMessage)
                    ),
                    "temperature", 0.7,
                    "max_tokens", 512
            );

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

            @SuppressWarnings("unchecked")
            Map<String, Object> response = restTemplate.postForObject(GROQ_URL, request, Map.class);

            if (response == null) {
                return "I couldn't reach the AI service just now. Please try again.";
            }

            @SuppressWarnings("unchecked")
            List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
            if (choices == null || choices.isEmpty()) {
                return "I'm not sure how to answer that yet. Please try asking something else.";
            }

            @SuppressWarnings("unchecked")
            Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
            Object content = message != null ? message.get("content") : null;

            return content != null ? content.toString().trim() : "I'm not sure how to answer that yet.";

        } catch (Exception e) {
            System.err.println("Groq API call failed: " + e.getMessage());
            return "I ran into a problem generating a reply. Please try again in a moment.";
        }
    }
}
