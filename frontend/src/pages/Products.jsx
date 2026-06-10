import { useEffect, useState } from "react"
import axios from "axios"

import ProductCard from "../components/ProductCard"

function Products() {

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

  )
}

export default Products