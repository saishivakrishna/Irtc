package Entities;



import jakarta.persistence.*;

@Entity
public class BookingPassenger {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private int age;
    private String gender;
    private String berth;

    @ManyToOne
    @JoinColumn(name = "booking_id")
    private Booking booking;

    // getters and setters
}

