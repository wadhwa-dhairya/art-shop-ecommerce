const mysql = require("mysql2")

const connection = mysql.createConnection({

  host: "localhost",

  user: "root",

  password: "admin",

  database: "artshop"

})

connection.connect((error) => {

  if(error){
    console.log("Database Error")
  }

  else{
    console.log("MySQL Connected")
  }

})

module.exports = connection