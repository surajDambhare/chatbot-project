package com.actions.bot.controller;

import com.actions.bot.model.ChatMessage;
import com.actions.bot.model.User;
import com.actions.bot.repository.ChatMessageRepository;
import com.actions.bot.repository.UserRepository;
import com.actions.bot.service.OpenAIService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/chat")
public class ChatController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private OpenAIService openAIService;

    @PostMapping("/message")
    public ResponseEntity<?> chat(@AuthenticationPrincipal UserDetails userDetails,
                                  @RequestBody ChatMessage incomingMessage) {

        String username = userDetails.getUsername();
        User user = userRepository.findByUsername(username).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }

        ChatMessage userMessage = new ChatMessage();
        userMessage.setUser(user);
        userMessage.setMessage(incomingMessage.getMessage());
        userMessage.setSender("USER");
        userMessage.setTimestamp(LocalDateTime.now());
        chatMessageRepository.save(userMessage);

        String cleanedMessage = incomingMessage.getMessage()
                .trim();

        String aiResponse = openAIService.getChatResponse(cleanedMessage);

        if (aiResponse == null || aiResponse.trim().isEmpty()) {
            aiResponse = "I'm not sure how to respond to that, but I'm still learning! 🤖";
        }

        System.out.println("Bot Response: " + aiResponse);

        ChatMessage botMessage = new ChatMessage();
        botMessage.setUser(user);
        botMessage.setMessage(aiResponse);
        botMessage.setSender("BOT");
        botMessage.setTimestamp(LocalDateTime.now());
        chatMessageRepository.save(botMessage);

        return ResponseEntity.ok(Map.of("message", aiResponse));
    }
}
