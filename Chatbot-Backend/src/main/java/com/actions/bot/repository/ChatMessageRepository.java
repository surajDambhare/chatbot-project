package com.actions.bot.repository;

import com.actions.bot.model.ChatMessage;
import com.actions.bot.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findByUserOrderByTimestamp(User user);
}
