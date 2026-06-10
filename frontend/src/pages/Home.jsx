import { useEffect, useState } from "react"
import axios from "axios"

import ProductCard from "../components/ProductCard"

function Home() {

  const [products, setProducts] = useState([])

  useEffect(() => {

    axios.get("http://localhost:5000/products")

      .then((response) => {

        setProducts(response.data)

      })

      .catch((error) => {

        console.log(error)

      })

  }, [])

  return (

    <div>

      <div className="hero-section">

        <h1>Welcome To Art Shop</h1>

        <p>
          Buy Beautiful Paintings And Artwork
        </p>

      </div>

      <h2 className="featured-heading">
        Featured Products
      </h2>

      <div className="products-container">

        {
          products.map((item) => (

            <ProductCard
              key={item.id}
              id={item.id}
              image={item.image}
              title={item.title}
              price={`₹${item.price}`}
            />

          ))
        }

      </div>

    </div>

  )
}

export default Home