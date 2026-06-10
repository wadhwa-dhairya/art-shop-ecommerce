import { useState } from "react"
import axios from "axios"

function AddProduct() {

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

      const response = await axios.post(

        "http://localhost:5000/add-product",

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

        <h1>Add Product</h1>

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
          Add Product
        </button>

      </form>

    </div>

  )
}

export default AddProduct