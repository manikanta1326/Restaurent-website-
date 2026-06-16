import { useState } from "react";
import axios from "axios";

function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/reservations",
        formData
      );

      alert("Reservation Booked!");

      setFormData({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: 1,
      });
    } catch (error) {
      alert("Error booking reservation");
    }
  };

  return (
    <section style={{ padding: "40px" }}>
      <h2>Book a Table</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="guests"
          min="1"
          value={formData.guests}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">
          Book Table
        </button>
      </form>
    </section>
  );
}

export default ReservationForm;