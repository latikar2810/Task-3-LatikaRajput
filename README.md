# 🗄️ Project 3 - Database Integration

## 📌 Overview

This project demonstrates how to integrate a database into a Node.js and Express.js application. It implements CRUD (Create, Read, Update, Delete) operations using SQLite, allowing data to be stored and managed efficiently through RESTful API endpoints.

## ✨ Features

* Create new users
* View all users
* Update existing users
* Delete users
* SQLite database integration
* RESTful API development
* JSON request and response handling
* Input validation

## 🛠️ Technologies Used

* Node.js
* Express.js
* SQLite3
* JavaScript

## 📂 Project Structure

```
Project3/
├── server.js
├── package.json
├── package-lock.json
├── users.db
├── .gitignore
└── README.md
```

## 📡 API Endpoints

### ➤ Get All Users

```
GET /users
```

### ➤ Add a User

```
POST /users
```

Request Body:

```json
{
  "name": "Alok"
}
```

### ➤ Update a User

```
PUT /users/:id
```

Request Body:

```json
{
  "name": "Updated Name"
}
```

### ➤ Delete a User

```
DELETE /users/:id
```

## ⚙️ Installation

1. Install project dependencies:

```bash
npm install
```

2. Start the server:

```bash
node server.js
```

3. Open your API using:

```
http://localhost:3000
```

## 📚 Learning Outcomes

* Database Integration
* CRUD Operations
* REST API Development
* SQL Queries
* Backend Development with Express.js
* Data Persistence using SQLite

## 👨‍💻 Author

**Latika Rajput**
