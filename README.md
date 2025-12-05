Your README file is **almost perfect**, but a few things must be fixed:

---

# ✅ **I will fix your README EXACTLY and insert your images properly.**

Your images are inside the folder:

```
image/
```

and you renamed them as:

```
server-running.png
post-create-student.png
get-all-students.png
get-one-student.png
put-update-student.png
delete-student.png
get-all-empty.png
```

So your README must reference them **like this**:

```
![description](./image/file-name.png)
```

---

# ✅ **Here is your FULLY FIXED README.md — Copy/Paste this over your file**

```md
# 📚 Student Management REST API

### **Author: Anirudh Amuda (ID: 001674734)**

A simple RESTful API built using **Node.js**, **Express.js**, and **MongoDB Atlas** to manage student records.

This backend supports full CRUD operations:

- **Create** a student  
- **Read** all students  
- **Read** a specific student  
- **Update** a student  
- **Delete** a student  

---

# 🚀 Technologies Used

- **Node.js**
- **Express.js**
- **MongoDB Atlas**
- **Thunder Client / Postman**
- **Dotenv**
- **Nodemon**

---

# 📂 Project Structure

```

student-api/
│── server.js
│── package.json
│── .env
│── node_modules/
│── README.md
│── image/
│     ├── server-running.png
│     ├── post-create-student.png
│     ├── get-all-students.png
│     ├── get-all-empty.png
│     ├── get-one-student.png
│     ├── put-update-student.png
│     ├── delete-student.png

````

---

# ⚙️ Setup Instructions

### **1️⃣ Install Dependencies**

```bash
npm install
````

### **2️⃣ Create a .env File**

Inside `.env`:

```
MONGO_URI=your_mongodb_connection_string
DB_NAME=studentDB
COLLECTION_NAME=students
PORT=5050
```

### **3️⃣ Start the Server**

```bash
npm run dev
```

Server runs at:

```
http://localhost:5050
```

### ✅ Server Running Screenshot

![Server Running](./image/server-running.png)

---

# 🛠 API Endpoints (CRUD)

---

## **1. Create a Student (POST)**

**URL:**

```
POST http://localhost:5050/students
```

**Sample Body:**

```json
{
  "name": "Anirudh",
  "age": 23,
  "major": "Computer Science"
}
```

### 📸 Screenshot

![POST Create Student](./image/post-create-student.png)

---

## **2. Get All Students (GET)**

**URL:**

```
GET http://localhost:5050/students
```

### 📸 Screenshot

![GET All Students](./image/get-all-students.png)

---

## **3. Get All Students (Empty Response)**

(After deleting records)

![GET All Empty](./image/get-all-empty.png)

---

## **4. Get One Student (GET by ID)**

```
GET http://localhost:5050/students/<id>
```

### 📸 Screenshot

![GET One Student](./image/get-one-student.png)

---

## **5. Update a Student (PUT)**

**URL:**

```
PUT http://localhost:5050/students/<id>
```

**Sample Body:**

```json
{
  "name": "Anirudh Updated",
  "age": 24,
  "major": "Data Engineering"
}
```

### 📸 Screenshot

![PUT Update Student](./image/put-update-student.png)

---

## **6. Delete a Student (DELETE)**

```
DELETE http://localhost:5050/students/<id>
```

### 📸 Screenshot

![DELETE Student](./image/delete-student.png)

---

# 🧪 Status Codes Returned

| Code                 | Meaning               |
| -------------------- | --------------------- |
| **200 OK**           | Request succeeded     |
| **201 Created**      | New record inserted   |
| **400 Bad Request**  | Invalid data          |
| **404 Not Found**    | No matching student   |
| **500 Server Error** | Database/server issue |

---

# 📝 Notes

* All CRUD endpoints were tested using Thunder Client.
* MongoDB Atlas connection is functional.
* Server runs successfully at **[http://localhost:5050](http://localhost:5050)**.
* The project meets all assignment requirements.

---
