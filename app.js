const express = require("express");
const app = express();
const { Pool }  = require("pg");
const cors = require("cors");

app.use(cors({
	origin:'http://localhost:5173'
}));

const pool = new Pool({
  user:'postgres',
  host:'localhost',
  database:'blog',
  password: 'jagadeesh',
  port: '5432'
});

pool.connect((err,client,done)=>{
	if(err){
		throw new Error("postgres database unable to connect");
	}
	console.log("connected to postgres at 5432 port sucessfully");
});

app.get("/",(req,res)=>{
 res.send('<p>i am a webpage </p> <button> click me </button>');
});


app.get("/",(req,res)=>{
	res.send({res:"hi"});
});

app.get("/db",async (req,res)=>{
	const response = await pool.query("select NOW() as now");
	const time = response.rows[0];
	return res.json({res:time});
});


app.listen(5000,()=>{
	console.log("listening at port 5000");
});
