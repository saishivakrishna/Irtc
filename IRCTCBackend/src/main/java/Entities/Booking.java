package Entities;


import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.List;

@Entity
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pnr;
    private LocalDate dateOfJourney;
    private String classType;
    private String quota;
    private double amount;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "train_id")
    private Train train;

    @OneToMany(mappedBy = "booking", cascade = CascadeType.ALL)
    private List<BookingPassenger> passengers;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getPnr() {
		return pnr;
	}

	public void setPnr(String pnr) {
		this.pnr = pnr;
	}

	public LocalDate getDateOfJourney() {
		return dateOfJourney;
	}

	public void setDateOfJourney(LocalDate dateOfJourney) {
		this.dateOfJourney = dateOfJourney;
	}

	public String getClassType() {
		return classType;
	}

	public void setClassType(String classType) {
		this.classType = classType;
	}

	public String getQuota() {
		return quota;
	}

	public void setQuota(String quota) {
		this.quota = quota;
	}

	public double getAmount() {
		return amount;
	}

	public void setAmount(double amount) {
		this.amount = amount;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public Train getTrain() {
		return train;
	}

	public void setTrain(Train train) {
		this.train = train;
	}

	public List<BookingPassenger> getPassengers() {
		return passengers;
	}

	public void setPassengers(List<BookingPassenger> passengers) {
		this.passengers = passengers;
	}

	public Booking(Long id, String pnr, LocalDate dateOfJourney, String classType, String quota, double amount,
			User user, Train train, List<BookingPassenger> passengers) {
		super();
		this.id = id;
		this.pnr = pnr;
		this.dateOfJourney = dateOfJourney;
		this.classType = classType;
		this.quota = quota;
		this.amount = amount;
		this.user = user;
		this.train = train;
		this.passengers = passengers;
	}

 
}

