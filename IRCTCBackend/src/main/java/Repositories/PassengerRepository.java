package Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import Entities.Passenger;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {
    List<Passenger> findByUserId(Long userId);
}
