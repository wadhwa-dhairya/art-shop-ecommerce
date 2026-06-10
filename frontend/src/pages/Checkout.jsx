import axios from "axios"

function Checkout({ cart, user, setCart }) {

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

      alert(response.data.message)

      setCart([])

    }

    catch(error){

      console.log(error)

    }

  }

  return (

    <div className="cart-page">

      <h1>Checkout Page</h1>

      <h2>Total Amount: ₹{totalPrice}</h2>

      <button
        className="checkout-btn"
        onClick={placeOrder}
      >
        Place Order
      </button>

    </div>

  )
}

export default Checkout