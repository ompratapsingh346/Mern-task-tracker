require("dotenv").config();
console.log(process.env.MONGO_URI);

const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;

async function run() {
  try {
    const client = new MongoClient(uri);
    await client.connect();

    console.log("✅ Connected Successfully");

    await client.close();
  } catch (err) {
    console.error(err);
  }
}

run();