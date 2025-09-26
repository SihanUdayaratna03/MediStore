package com.medistore.medistore.repository;


import com.medistore.medistore.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User,Long> {

}
