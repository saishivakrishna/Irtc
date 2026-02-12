package Controllers;



import org.springframework.web.bind.annotation.*;

import Entities.Train;
import Repositories.TrainRepository;

import org.springframework.beans.factory.annotation.Autowired;


import java.util.List;

@RestController
@RequestMapping("/api/trains")
@CrossOrigin(origins = "http://localhost:3000")
public class TrainController {

    @Autowired
    private TrainRepository trainRepository;

    @GetMapping
    public List<Train> getTrains(@RequestParam String source, @RequestParam String destination) {
        return trainRepository.findAll().stream()
                .filter(t -> t.getSource().equalsIgnoreCase(source) && t.getDestination().equalsIgnoreCase(destination))
                .toList();
    }

    @PostMapping
    public Train addTrain(@RequestBody Train train) {
        return trainRepository.save(train);
    }
}

