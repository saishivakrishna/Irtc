package Controllers;



import org.springframework.web.bind.annotation.*;

import Entities.*;
import Repositories.*;

import org.springframework.beans.factory.annotation.Autowired;


import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;
    @Autowired
    private BookingPassengerRepository bookingPassengerRepository;
    @Autowired
    private TrainRepository trainRepository;
    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        booking.setPnr(UUID.randomUUID().toString().substring(0, 8));
        Train train = trainRepository.findById(booking.getTrain().getId()).orElseThrow();
        booking.setTrain(train);
        User user = userRepository.findById(booking.getUser().getId()).orElseThrow();
        booking.setUser(user);

        Booking savedBooking = bookingRepository.save(booking);

        for (BookingPassenger p : booking.getPassengers()) {
            p.setBooking(savedBooking);
            bookingPassengerRepository.save(p);
        }

        // Update seats
        train.setSeatsAvailable(train.getSeatsAvailable() - booking.getPassengers().size());
        trainRepository.save(train);

        return savedBooking;
    }

    @GetMapping("/{id}")
    public Booking getBooking(@PathVariable Long id) {
        return bookingRepository.findById(id).orElseThrow();
    }
}

