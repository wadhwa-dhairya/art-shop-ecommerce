import axios from "axios"
import { Link } from "react-router-dom"

function ProductCard(props) {
  const deleteProduct = async () => {

  try{

    const response = await axios.delete(

      `http://localhost:5000/delete-product/${props.id}`

    )

    alert(response.data.message)

    window.location.reload()

  }

  catch(error){

    console.log(error)

  }

}

  return (

    <div className="product-card">

      <img
        src={props.image}
        alt="art"
      />

      <h3>{props.title}</h3>

      <p>{props.price}</p>

      <Link to={`/product/${props.id}`}>
        <button>View Details</button>
        <button onClick={deleteProduct}>
  Delete Product
</button>
<Link to={`/edit-product/${props.id}`}>

  <button>
    Edit Product
  </button>

</Link>
      </Link>

    </div>
  )
}

export default ProductCard