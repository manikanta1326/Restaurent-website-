import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchReservations();
    fetchOrders();
  }, []);

  const fetchReservations = async () => {
    const res = await axios.get("http://localhost:5000/api/reservations");
    setReservations(res.data);
  };

  const deleteReservation = async (id) => {
    await axios.delete(`http://localhost:5000/api/reservations/${id}`);
    fetchReservations();
  };

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5000/api/orders");
    setOrders(res.data);
  };

  const updateOrderStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/orders/${id}`, { status });
    fetchOrders();
  };

  return (
    <div className="admin-container">
      {/* Dashboard Header Phase */}
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button 
          className="btn-logout"
          onClick={() => {
            localStorage.removeItem("admin");
            window.location.reload();
          }}
        >
          Logout
        </button>
      </div>

      {/* Stats Cards Section */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Reservations</h3>
          <p className="stat-number">{reservations.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{orders.length}</p>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="table-section">
        <h3>Recent Reservations</h3>
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Time</th>
                <th>Guests</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r._id}>
                  <td>{r.name}</td>
                  <td>{r.phone}</td>
                  <td>{r.date}</td>
                  <td>{r.time}</td>
                  <td><span className="badge-guests">{r.guests}</span></td>
                  <td>
                    <button className="btn-delete" onClick={() => deleteReservation(r._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Orders Table */}
      <div className="table-section">
        <h3>Customer Orders</h3>
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.customerName || "—"}</td>
                  <td>{order.phone || "—"}</td>
                  <td>{order.address || "—"}</td>
                  <td className="order-total">₹{order.totalAmount}</td>
                  <td>
                    <select
                      className={`status-select ${order.status.toLowerCase().replace(/\s+/g, '-')}`}
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;