require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5050;

const client = new MongoClient(process.env.ATLAS_URI);
let collection;

async function connectToDatabase() {
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME || "schoolApi");
    collection = db.collection(process.env.COLLECTION_NAME || "students");
    console.log("✅ Connected to MongoDB Atlas");

    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}

connectToDatabase();

app.get("/", (req, res) => {
  res.send("API is up ✅");
});
// GET all students
app.get("/students", async (req, res) => {
  const students = await collection.find({}).toArray();
  res.send(students);
});
// GET one student
app.get("/students/:id", async (req, res) => {
  const id = req.params.id;
  const student = await collection.findOne({ _id: new ObjectId(id) });
  res.send(student);
});
// CREATE student
app.post("/students", async (req, res) => {
  const newStudent = req.body;
  const result = await collection.insertOne(newStudent);
  res.send(result);
});
// UPDATE student
app.put("/students/:id", async (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;

  const result = await collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: updatedData }
  );

  res.send(result);
});
// DELETE student
app.delete("/students/:id", async (req, res) => {
  const id = req.params.id;
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
});
