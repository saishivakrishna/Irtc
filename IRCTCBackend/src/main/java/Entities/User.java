package Entities;



import jakarta.persistence.*;
import java.util.List;

@Entity
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    @Column(unique = true)
    private String email;
    private String password;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Passenger> passengers;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<PaymentDetail> payments;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public List<Passenger> getPassengers() {
		return passengers;
	}

	public void setPassengers(List<Passenger> passengers) {
		this.passengers = passengers;
	}

	public List<PaymentDetail> getPayments() {
		return payments;
	}

	public void setPayments(List<PaymentDetail> payments) {
		this.payments = payments;
	}

	public User(Long id, String name, String email, String password, List<Passenger> passengers,
			List<PaymentDetail> payments) {
		super();
		this.id = id;
		this.name = name;
		this.email = email;
		this.password = password;
		this.passengers = passengers;
		this.payments = payments;
	}

    
}

