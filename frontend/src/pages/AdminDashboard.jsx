import { useEffect, useState } from "react"
import axios from "axios"

function AdminDashboard() {

  const [dashboard, setDashboard] = useState({})

  useEffect(() => {

    axios.get("http://localhost:5000/dashboard")

      .then((response) => {

        setDashboard(response.data)

      })

      .catch((error) => {

        console.log(error)

      })

  }, [])

  return (

    <div className="dashboard-page">

      <h1>Admin Dashboard</h1>

      <div className="dashboard-cards">

        <div className="dashboard-card">

          <h2>Total Products</h2>

          <h1>{dashboard.products}</h1>

        </div>

        <div className="dashboard-card">

          <h2>Total Users</h2>

          <h1>{dashboard.users}</h1>

        </div>

        <div className="dashboard-card">

          <h2>Total Orders</h2>

          <h1>{dashboard.orders}</h1>

        </div>

      </div>

    </div>

  )
}

export default AdminDashboard