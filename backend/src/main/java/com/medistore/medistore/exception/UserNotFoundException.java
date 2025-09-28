package com.medistore.medistore.exception;

public class UserNotFoundException extends RuntimeException{
    public UserNotFoundException(Long user_id) {
        super("Could not find user with id " + user_id);
    }
}
