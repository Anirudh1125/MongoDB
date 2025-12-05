// -------------------------------
// Student Management REST API
// Author: Anirudh Amuda (ID: 001674734)
// -------------------------------

import express from "express";
import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";

dotenv.config();
const app = express();

app.use(express.json());

// -------------------------------
// MongoDB Connection
// -------------------------------
const client = new MongoClient(process.env.MONGO_URI);

let collection;

async function connectDB() {
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME);
    collection = db.collection(process.env.COLLECTION_NAME);
    console.log("✅ Connected to MongoDB Atlas");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
}

connectDB();

// ---------------------------------------------------
// Helper: Standard Error Handler
// ---------------------------------------------------
function handleError(res, error) {
  console.error(error);
  res.status(500).json({ error: "Internal Server Error" });
}

// ---------------------------------------------------
// GET ALL STUDENTS
// ---------------------------------------------------
app.get("/students", async (req, res) => {
  try {
    const students = await collection.find({}).toArray();
    res.status(200).json(students);
  } catch (error) {
    handleError(res, error);
  }
});

// ---------------------------------------------------
// GET ONE STUDENT BY ID
// ---------------------------------------------------
app.get("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid student ID format" });
    }

    const student = await collection.findOne({ _id: new ObjectId(id) });

    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    handleError(res, error);
  }
});

// ---------------------------------------------------
// CREATE A NEW STUDENT (POST)
// ---------------------------------------------------
app.post("/students", async (req, res) => {
  try {
    const newStudent = req.body;

    // Basic field validation
    if (!newStudent.name || !newStudent.age || !newStudent.major) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await collection.insertOne(newStudent);
    res.status(201).json(result);
  } catch (error) {
    handleError(res, error);
  }
});

// ---------------------------------------------------
// UPDATE A STUDENT (PUT)
// ---------------------------------------------------
app.put("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid student ID format" });
    }

    const updatedData = req.body;

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedData }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
});

// ---------------------------------------------------
// DELETE A STUDENT (DELETE)
// ---------------------------------------------------
app.delete("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid student ID format" });
    }

    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
});

// -------------------------------
// START SERVER
// -------------------------------
const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
