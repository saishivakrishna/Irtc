package Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import Entities.Train;

public interface TrainRepository extends JpaRepository<Train, Long> {}