const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3001;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database("database.db");

// Create Tables
db.serialize(() => {

    db.run(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    )
    `);

    db.run(`
    CREATE TABLE IF NOT EXISTS products(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        description TEXT,
        price INTEGER
    )
    `);

    db.run(`
    CREATE TABLE IF NOT EXISTS orders(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT,
        product TEXT,
        price INTEGER
    )
    `);

    // Sample Products
    db.run(`INSERT OR IGNORE INTO products
    (id,name,description,price)
    VALUES
    (1,'Laptop','Dell Laptop',50000)`);

    db.run(`INSERT OR IGNORE INTO products
    (id,name,description,price)
    VALUES
    (2,'Phone','Samsung Phone',20000)`);

    db.run(`INSERT OR IGNORE INTO products
    (id,name,description,price)
    VALUES
    (3,'Headphone','Wireless Headphone',2500)`);

});

// ------------------- PRODUCTS --------------------

app.get("/products",(req,res)=>{

    db.all("SELECT * FROM products",[],(err,rows)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(rows);

    });

});

// Product Details

app.get("/products/:id",(req,res)=>{

    db.get(
        "SELECT * FROM products WHERE id=?",
        [req.params.id],
        (err,row)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json(row);

        });

});

// ---------------- REGISTER -----------------

app.post("/register",(req,res)=>{

    const {username,password}=req.body;

    db.run(
        "INSERT INTO users(username,password) VALUES(?,?)",
        [username,password],
        function(err){

            if(err){

                return res.json({
                    message:"Username already exists"
                });

            }

            res.json({
                message:"Registration Successful"
            });

        });

});

// ---------------- LOGIN -----------------

app.post("/login",(req,res)=>{

    const {username,password}=req.body;

    db.get(
        "SELECT * FROM users WHERE username=? AND password=?",
        [username,password],
        (err,row)=>{

            if(row){

                res.json({
                    success:true,
                    message:"Login Successful"
                });

            }else{

                res.json({
                    success:false,
                    message:"Invalid Username or Password"
                });

            }

        });

});

// ---------------- ORDER -----------------

app.post("/order",(req,res)=>{

    const {username,product,price}=req.body;

    db.run(
        "INSERT INTO orders(username,product,price) VALUES(?,?,?)",
        [username,product,price],
        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({
                message:"Order Placed Successfully"
            });

        });

});

// ---------------- VIEW ORDERS -----------------

app.get("/orders",(req,res)=>{

    db.all(
        "SELECT * FROM orders",
        [],
        (err,rows)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(rows);

        });

});

// ---------------- START SERVER -----------------

app.listen(PORT,()=>{

    console.log(`Server running at http://localhost:${PORT}`);

});