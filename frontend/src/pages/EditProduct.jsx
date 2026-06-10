import { useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

function EditProduct() {

  const { id } = useParams()

  const [productData, setProductData] = useState({

    title: "",
    price: "",
    image: ""

  })

  const handleChange = (event) => {

    setProductData({

      ...productData,

      [event.target.name]: event.target.value

    })

  }

  const handleSubmit = async (event) => {

    event.preventDefault()

    try{

      const response = await axios.put(

        `http://localhost:5000/update-product/${id}`,

        productData

      )

      alert(response.data.message)

    }

    catch(error){

      console.log(error)

    }

  }

  return (

    <div className="form-page">

      <form
        className="form-box"
        onSubmit={handleSubmit}
      >

        <h1>Edit Product</h1>

        <input
          type="text"
          placeholder="Enter Product Title"
          name="title"
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Enter Price"
          name="price"
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Enter Image URL"
          name="image"
          onChange={handleChange}
        />

        <button type="submit">
          Update Product
        </button>

      </form>

    </div>

  )
}

export default EditProduct