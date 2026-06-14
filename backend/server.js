const express = require("express")
require("dotenv").config()
const { MongoClient } = require("mongodb")
const bodyparser=require('body-parser')
 const cors=require("cors")
 
const url = process.env.MONGO_URI
const client = new MongoClient(url)

const dbName = 'passop';
const app = express()

const port = process.env.PORT
app.use(bodyparser.json())
 app.use(cors())

 

 client.connect();
 
 //get all the passwords
app.get("/", async (req, res) => {
    const db = client.db(dbName)
    const collection = db.collection('passwords')
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

//Save a password
app.post("/", async (req, res) => {
    const password=req.body
    const db = client.db(dbName)
    const collection = db.collection('passwords')
    const findResult = await collection.insertOne(password);
    res.send({success: true ,result:findResult})
})

//Delete a password by id
app.delete("/", async (req, res) => {
    const password=req.body
    const db = client.db(dbName)
    const collection = db.collection('passwords')
    const findResult = await collection.deleteOne(password);
    res.send({success: true ,result:findResult})
})

app.listen(port, () => {
    console.log(`Sever run at port http://localhost:${port}`)
})