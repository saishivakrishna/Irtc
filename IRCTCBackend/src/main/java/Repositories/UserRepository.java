package Repositories;



import org.springframework.data.jpa.repository.JpaRepository;

import Entities.*;

import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}










