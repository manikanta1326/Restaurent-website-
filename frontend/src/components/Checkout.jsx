import { useState } from "react";
import axios from "axios";

function Checkout({ cart }) {
  const [customerName, setCustomerName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const placeOrder = async () => {
    await axios.post(
      "http://localhost:5000/api/orders",
      {
        customerName,
        phone,
        address,
        items: cart,
        totalAmount,
      }
    );

    alert("Order Placed Successfully");
  };

  return (
    <div>
      <h2>Checkout</h2>

      <input
        placeholder="Name"
        value={customerName}
        onChange={(e) =>
          setCustomerName(
            e.target.value
          )
        }
      />

      <br />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <br />

      <textarea
        placeholder="Address"
        value={address}
        onChange={(e) =>
          setAddress(
            e.target.value
          )
        }
      />

      <h3>Total: ₹{totalAmount}</h3>

      <button onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

export default Checkout;