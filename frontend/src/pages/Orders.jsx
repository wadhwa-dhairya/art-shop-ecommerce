import { useEffect, useState } from "react"
import axios from "axios"

function Orders() {

  const [orders, setOrders] = useState([])

  useEffect(() => {

    axios.get("http://localhost:5000/orders")

      .then((response) => {

        setOrders(response.data)

      })

      .catch((error) => {

        console.log(error)

      })

  }, [])

  return (

    <div className="orders-page">

      <h1>All Orders</h1>

      {
        orders.map((item) => (

          <div
            className="order-card"
            key={item.id}
          >

            <h2>
              Order ID: {item.id}
            </h2>

            <h3>
              Customer: {item.user_name}
            </h3>

            <h3>
              Total Price: ₹{item.total_price}
            </h3>

          </div>

        ))
      }

    </div>

  )
}

export default Orders