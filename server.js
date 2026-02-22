const express = require('express');
require('dotenv').config();
const app = require('./app')
const connectDB = require("./db")
const port = process.env.PORT ||3000 ;

connectDB();
app.listen(port, ()=>{
    console.log(`Your server is on http://localhost:${port} `);
});