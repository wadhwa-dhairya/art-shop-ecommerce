import axios from "axios"
import { useState } from "react"

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleChange = (event) => {

    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    })

  }

  const handleSubmit = async (event) => {

  event.preventDefault()

  try{

    const response = await axios.post(

      "http://localhost:5000/register",

      formData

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

        <h1>Register</h1>

        <input
          type="text"
          placeholder="Enter Name"
          name="name"
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          onChange={handleChange}
        />

        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          onChange={handleChange}
        />

        <button type="submit">
          Register
        </button>

      </form>

    </div>

  )
}

export default Register