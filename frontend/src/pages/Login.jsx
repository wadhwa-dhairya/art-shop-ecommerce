import { useState } from "react"
import axios from "axios"

function Login({ setUser }) {

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (event) => {

    setLoginData({
      ...loginData,
      [event.target.name]: event.target.value
    })

  }

  const handleSubmit = async (event) => {

    event.preventDefault()

    try {

      const response = await axios.post(

        "http://localhost:5000/login",

        loginData

      )

      alert(response.data.message)

      if(response.data.user){

        setUser(response.data.user)

      }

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

        <h1>Login</h1>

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
          Login
        </button>

      </form>

    </div>

  )

}

export default Login