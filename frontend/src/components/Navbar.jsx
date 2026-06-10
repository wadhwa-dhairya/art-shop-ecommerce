import { Link } from "react-router-dom"

function Navbar({ cart, user, setUser }) {

  return (

    <nav className="navbar">

      <h2 className="logo">
        Art Shop
      </h2>

      {
        user && (

          <div className="user-info">

            <h3>
              Welcome, {user.name}
            </h3>

            <button
              onClick={() => setUser(null)}
            >
              Logout
            </button>

          </div>

        )
      }

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link to="/register">Register</Link>
        </li>

        <li>
          <Link to="/cart">
            Cart ({cart.length})
          </Link>
        </li>
        <li>
  <Link to="/add-product">
    Add Product
  </Link>
</li>
<li>
  <Link to="/orders">
    Orders
  </Link>
</li>
<li>
  <Link to="/admin-dashboard">
    Admin Dashboard
  </Link>
</li>

      </ul>

    </nav>

  )
}

export default Navbar