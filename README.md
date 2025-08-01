# 💎 Gemstore REST API

This is a simple RESTful API built using **Node.js** and **Express** that simulates a gem store where users can manage their gem collections.


## 🛠 Features

- Create a new user and add gems
- Get all users or individual user data
- Update existing gem details
- Delete a gem or an entire user
- In-memory storage (no database yet)


## 📦 Endpoints

### 🔍 GET `/`

Get all users and their gems.

#### ✅ Sample Response:

```json
[
  {
    "username": "sneha",
    "gems": [
      { "name": "ruby", "price": 100, "quantity": 10 },
      { "name": "sapphire", "price": 200, "quantity": 5 }
    ]
  }
]
```

---

### 🔍 GET `/:username`

Fetch a specific user and their gems.

#### Example: `GET /sneha`

---

### ➕ POST `/`

Add a new gem to a user. If the user doesn't exist, create the user.

#### ✅ Request Body:

```json
{
  "username": "sneha",
  "name": "ruby",
  "price": 100,
  "quantity": 5
}
```

* If gem already exists → `409 Conflict`
* If new → `201 Created`

---

### ♻️ PUT `/`

Update an existing gem’s details for a user.

#### ✅ Request Body:

```json
{
  "username": "sneha",
  "name": "ruby",
  "price": 150,
  "quantity": 20
}
```

* Returns `200 OK` on success
* Returns `404 Not Found` if gem or user doesn't exist

---

### ❌ DELETE `/`

Delete an entire user from the gemstore.

#### ✅ Request Body:

```json
{
  "username": "john"
}
```

* Returns `204 No Content` if deleted
* Returns `404 Not Found` otherwise

---

### ❌ DELETE `/:username`

Delete a specific gem of a user.

#### ✅ Request Body:

```json
{
  "username": "sneha",
  "name": "ruby"
}
```

* Returns `204 No Content` if deleted
* Returns `404 Not Found` if user or gem not found

---

![App Screenshot](./Screenshot%202025-08-01%20at%206.55.10 PM.png)

![App Screenshot](./Screenshot%202025-08-01%20at%206.57.09 PM.png)

![App Screenshot](./Screenshot%202025-08-01%20at%206.57.39 PM.png)

![App Screenshot](./Screenshot%202025-08-01%20at%206.59.26 PM.png)