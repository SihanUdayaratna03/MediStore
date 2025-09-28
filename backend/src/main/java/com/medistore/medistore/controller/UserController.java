package com.medistore.medistore.controller;

import com.medistore.medistore.exception.UserNotFoundException;
import com.medistore.medistore.model.User;
import com.medistore.medistore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")

public class UserController {
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/user")
    User newUser(@RequestBody  User newuser) {
        return userRepository.save(newuser);

    }
    @GetMapping("/users")
    List<User> getUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/user/{userId}")
    User getUserById(@PathVariable Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(()->new UserNotFoundException(userId));
    }

    @PutMapping("/user/{userId}")
    User updateUserById(@PathVariable Long userId, @RequestBody User newUser) {
        return userRepository.findById(userId)
                .map(user ->{
                   user.setUsername(newUser.getUsername());
                   user.setName(newUser.getName());
                   user.setId(userId);
                   user.setCreated_at(newUser.getCreated_at());
                   user.setPassword_hash(newUser.getPassword_hash());
                   user.setIs_active(newUser.getIs_active());
                   user.setRole(newUser.getRole());
                   return userRepository.save(user);
        }).orElseThrow(()->new UserNotFoundException(userId));
    }
}
