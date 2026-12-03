// npx nodemon app.js || npm run dev

const http = require("http")
const path = require("path")
const qs = require('querystring')
const dotenv = require('dotenv')
dotenv.config()
const fs = require("fs");

const {MongoClient} = require("mongodb")




let collection;

const client = new MongoClient('mongodb://localhost:27017/')

const connect = async()=>{
    await client.connect()
    console.log("Mongodb Connected Successfully...")
    const db = client.db('college')
    collection = db.collection('students')
}

connect()

const server = http.createServer(async(req,res)=>{
    if(req.url =='/' && req.method == 'GET') {
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
        res.end(fs.readFileSync(path.join(__dirname, 'form.html'), 'utf-8'))
    }
    else if(req.url == '/register' && req.method == 'POST') {
        let body = '' 
        req.on('data',d=>body+=d)
        req.on('end',async()=>{
         const data = qs.parse(body)
         await collection.insertOne({
            name:data.name,
            email:data.email,
            phone:data.phone
         })
         res.end('Data Saved successfully')
        })
    }
    else if(req.url == '/students' && req.method == 'GET') {
        const data = await collection.find().toArray()
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'})
        res.end(JSON.stringify(data))
    }

    })

const port = process.env.PORT || 3000

server.listen(port,()=>{
    console.log('server is running...')                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
})