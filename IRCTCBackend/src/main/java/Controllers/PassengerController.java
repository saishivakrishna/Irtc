package Controllers;



import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import Entities.*;
import Repositories.*;

import java.util.List;

@RestController
@RequestMapping("/api/users/{userId}/passengers")
@CrossOrigin(origins = "http://localhost:3000")
public class PassengerController {

    @Autowired
    private PassengerRepository passengerRepository;
    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<Passenger> getPassengers(@PathVariable Long userId) {
        return passengerRepository.findByUserId(userId);
    }

    @PostMapping
    public Passenger addPassenger(@PathVariable Long userId, @RequestBody Passenger passenger) {
        User user = userRepository.findById(userId).orElseThrow();
        passenger.setUser(user);
        return passengerRepository.save(passenger);
    }
}

