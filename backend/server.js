const express = require("express")
const cors = require("cors")

const app = express()
const connection = require("./db")

app.use(cors())

app.use(express.json())

app.get("/", (req, res) => {

  res.send("Backend Server Running")

})

app.get("/products", (req, res) => {

  const sql = "SELECT * FROM products"

  connection.query(sql, (error, result) => {

    if(error){

      res.json({
        message: "Database Error"
      })

    }

    else{

      res.json(result)

    }

  })

})
app.post("/register", (req, res) => {

  const { name, email, password } = req.body

  const sql = `
  
    INSERT INTO users (name, email, password)
    
    VALUES (?, ?, ?)
  
  `

  connection.query(

    sql,

    [name, email, password],

    (error, result) => {

      if(error){

        res.json({
          message: "Registration Failed"
        })

      }

      else{

        res.json({
          message: "User Registered Successfully"
        })

      }

    }

  )

})
app.post("/login", (req, res) => {

  const { email, password } = req.body

  const sql = `
  
    SELECT * FROM users
    
    WHERE email = ? AND password = ?
  
  `

  connection.query(

    sql,

    [email, password],

    (error, result) => {

      if(error){

        res.json({
          message: "Login Failed"
        })

      }

      else{

        if(result.length > 0){

          res.json({
            message: "Login Successful",
            user: result[0]
          })

        }

        else{

          res.json({
            message: "Invalid Email Or Password"
          })

        }

      }

    }

  )

})
app.post("/orders", (req, res) => {

  const { user_name, products, total_price } = req.body

  const sql = `
  
    INSERT INTO orders
    
    (user_name, products, total_price)
    
    VALUES (?, ?, ?)
  
  `

  connection.query(

    sql,

    [
      user_name,
      JSON.stringify(products),
      total_price
    ],

    (error, result) => {

      if(error){

        res.json({
          message: "Order Failed"
        })

      }

      else{

        res.json({
          message: "Order Placed Successfully"
        })

      }

    }

  )

})
app.post("/add-product", (req, res) => {

  const { title, price, image } = req.body

  const sql = `
  
    INSERT INTO products
    
    (title, price, image)
    
    VALUES (?, ?, ?)
  
  `

  connection.query(

    sql,

    [title, price, image],

    (error, result) => {

      if(error){

        res.json({
          message: "Product Not Added"
        })

      }

      else{

        res.json({
          message: "Product Added Successfully"
        })

      }

    }

  )

})
app.delete("/delete-product/:id", (req, res) => {

  const productId = req.params.id

  const sql = `
  
    DELETE FROM products
    
    WHERE id = ?
  
  `

  connection.query(

    sql,

    [productId],

    (error, result) => {

      if(error){

        res.json({
          message: "Product Not Deleted"
        })

      }

      else{

        res.json({
          message: "Product Deleted Successfully"
        })

      }

    }

  )

})
app.put("/update-product/:id", (req, res) => {

  const productId = req.params.id

  const { title, price, image } = req.body

  const sql = `
  
    UPDATE products
    
    SET title = ?, price = ?, image = ?
    
    WHERE id = ?
  
  `

  connection.query(

    sql,

    [title, price, image, productId],

    (error, result) => {

      if(error){

        res.json({
          message: "Product Not Updated"
        })

      }

      else{

        res.json({
          message: "Product Updated Successfully"
        })

      }

    }

  )

})
app.get("/orders", (req, res) => {

  const sql = "SELECT * FROM orders"

  connection.query(sql, (error, result) => {

    if(error){

      res.json({
        message: "Orders Fetch Failed"
      })

    }

    else{

      res.json(result)

    }

  })

})
app.get("/dashboard", (req, res) => {

  const dashboardData = {}

  connection.query(

    "SELECT COUNT(*) AS totalProducts FROM products",

    (error, productResult) => {

      dashboardData.products =
        productResult[0].totalProducts

      connection.query(

        "SELECT COUNT(*) AS totalUsers FROM users",

        (error, userResult) => {

          dashboardData.users =
            userResult[0].totalUsers

          connection.query(

            "SELECT COUNT(*) AS totalOrders FROM orders",

            (error, orderResult) => {

              dashboardData.orders =
                orderResult[0].totalOrders

              res.json(dashboardData)

            }

          )

        }

      )

    }

  )

})

app.listen(5000, () => {

  console.log("Server Running On Port 5000")

})