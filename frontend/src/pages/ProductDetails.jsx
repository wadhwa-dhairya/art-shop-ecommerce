import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

function ProductDetails({ cart, setCart }) {

  const { id } = useParams()

  const [product, setProduct] = useState(null)

  useEffect(() => {

    axios.get("http://localhost:5000/products")

      .then((response) => {

        const foundProduct = response.data.find(

          (item) => item.id == id

        )

        setProduct(foundProduct)

      })

      .catch((error) => {

        console.log(error)

      })

  }, [id])

  const addToCart = () => {

    setCart([

      ...cart,

      {
        ...product,
        quantity: 1
      }

    ])

  }

  if(!product){

    return <h1>Loading...</h1>

  }

  return (

    <div className="details-page">

      <img
        src={product.image}
        alt="art"
      />

      <div className="details-content">

        <h1>{product.title}</h1>

        <h2>₹{product.price}</h2>

        <p>
          Beautiful artwork for your home decoration.
        </p>

        <button onClick={addToCart}>
          Add To Cart
        </button>

      </div>

    </div>

  )
}

export default ProductDetails