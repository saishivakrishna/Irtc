package Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import Entities.PaymentDetail;

public interface PaymentDetailRepository extends JpaRepository<PaymentDetail, Long> {}
