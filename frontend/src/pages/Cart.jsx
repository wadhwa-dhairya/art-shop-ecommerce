import { Link } from "react-router-dom"
function Cart({ cart, setCart }) {

  const removeItem = (indexValue) => {

    const updatedCart = cart.filter(
      (item, index) => index !== indexValue
    )

    setCart(updatedCart)
  }

  const increaseQuantity = (indexValue) => {

    const updatedCart = [...cart]

    updatedCart[indexValue].quantity += 1

    setCart(updatedCart)
  }

  const decreaseQuantity = (indexValue) => {

    const updatedCart = [...cart]

    if (updatedCart[indexValue].quantity > 1) {
      updatedCart[indexValue].quantity -= 1
    }

    setCart(updatedCart)
  }

  const totalPrice = cart.reduce((total, item) => {

  return total + (item.price * item.quantity)

}, 0)
    

  return (

    <div className="cart-page">

      <h1>Your Cart</h1>

      {
        cart.length === 0 ? (

          <h2>Your Cart Is Empty</h2>

        ) : (

          <>
            {
              cart.map((item, index) => (

                <div className="cart-item" key={index}>

                  <img
                    src={item.image}
                    alt="art"
                  />

                  <div>

                    <h2>{item.title}</h2>

                    <p>{item.price}</p>

                    <div className="quantity-box">

                      <button
                        onClick={() => decreaseQuantity(index)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(index)}
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() => removeItem(index)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))
            }

            <h2 className="total-price">
              Total: ₹{totalPrice}
            </h2>
            <Link to="/payment">

  <button className="checkout-btn">
    Proceed To Checkout
  </button>

</Link>

          </>

        )
      }

    </div>

  )
}

export default Cart