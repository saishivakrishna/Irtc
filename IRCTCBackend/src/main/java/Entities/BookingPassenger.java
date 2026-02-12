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

	public void setBooking(Booking savedBooking) {
		// TODO Auto-generated method stub
		
	}

    // getters and setters
}

