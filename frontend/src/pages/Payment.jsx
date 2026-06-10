import { useState } from "react"
import axios from "axios"

function Payment({ cart, user, setCart }) {

  const [paymentMethod, setPaymentMethod] = useState("COD")

  const totalPrice = cart.reduce((total, item) => {

    return total + (item.price * item.quantity)

  }, 0)

  const placeOrder = async () => {

    try{

      const response = await axios.post(

        "http://localhost:5000/orders",

        {
          user_name: user.name,
          products: cart,
          total_price: totalPrice
        }

      )

      alert(

        `Payment Successful Using ${paymentMethod}`

      )

      alert(response.data.message)

      setCart([])

    }

    catch(error){

      console.log(error)

    }

  }

  return (

    <div className="payment-page">

      <h1>Payment Page</h1>

      <h2>Total Amount: ₹{totalPrice}</h2>

      <div className="payment-methods">

        <label>

          <input
            type="radio"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={(event) =>
              setPaymentMethod(event.target.value)
            }
          />

          Cash On Delivery

        </label>

        <label>

          <input
            type="radio"
            value="UPI"
            checked={paymentMethod === "UPI"}
            onChange={(event) =>
              setPaymentMethod(event.target.value)
            }
          />

          UPI

        </label>

        <label>

          <input
            type="radio"
            value="Card"
            checked={paymentMethod === "Card"}
            onChange={(event) =>
              setPaymentMethod(event.target.value)
            }
          />

          Credit / Debit Card

        </label>

      </div>

      <button
        className="checkout-btn"
        onClick={placeOrder}
      >
        Pay Now
      </button>

    </div>

  )
}

export default Payment