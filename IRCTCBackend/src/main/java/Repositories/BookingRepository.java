package Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import Entities.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {}
