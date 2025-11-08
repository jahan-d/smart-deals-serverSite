const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());


// MongoDB connection
const uri = "mongodb+srv://smartDBUser:RAiEWfZVQ5O0xO1i@smart-deals-server-db.cmy9yn1.mongodb.net/?appName=smart-deals-server-DB";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
  res.send('smart server is running');
});

async function runServer() {
    try {
        await client.connect();

        const db = client.db("smartDealsDB");
        const productsCollection = db.collection("products");

        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");

    }
    finally {

    }
}

runServer().catch(console.dir);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
}); 