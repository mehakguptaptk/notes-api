# Notes API

A RESTful API for creating, retrieving, updating, and deleting notes using Node.js, Express.js, and MongoDB. The project follows a modular backend architecture with request validation, centralized error handling, and standardized API responses.

## Features

- Complete CRUD operations
- MongoDB Atlas integration using Mongoose
- Request validation middleware
- Centralized error handling
- Custom ApiError and ApiResponse classes
- Standardized JSON responses
- Modular backend architecture
- Environment variable management
- Automatic creation and update timestamps

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **API Testing:** Postman
- **Version Control:** Git and GitHub

## Folder Structure

```
notes-api/
├── src/
│   ├── controllers/
│   │   └── note.controller.js
│   ├── db/
│   │   └── index.js
│   ├── middlewares/
│   │   ├── validateNote.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   └── note.models.js
│   ├── routes/
│   │   └── note.routes.js
│   ├── utils/
│   │   ├── ApiError.js
│   │   └── ApiResponse.js
│   ├── app.js
│   ├── constants.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| POST | `/notes` | Create a new note |
| GET | `/notes` | Retrieve all notes |
| GET | `/notes/:id` | Retrieve a specific note |
| PUT | `/notes/:id` | Update a note |
| DELETE | `/notes/:id` | Delete a note |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/mehakguptaptk/notes-api.git
cd notes-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

### 4. Start the server

```bash
npm start
```

The API will be available at:

```
http://localhost:5000
```

## Example Request

**POST /notes**

```json
{
  "title": "Learn Backend",
  "content": "Practice building REST APIs using Express and MongoDB."
}
```

## Example API Response

```json
{
  "statusCode": 200,
  "data": [],
  "message": "Notes fetched successfully",
  "success": true
}
```

## Error Handling

The API handles common errors using centralized error-handling middleware.

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Note created successfully |
| 400 | Invalid input or note ID |
| 404 | Note not found |
| 500 | Internal server error |

## Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs from scratch
- Connecting Express.js applications with MongoDB
- Working with Mongoose schemas and models
- Implementing middleware and centralized error handling
- Organizing backend code into routes, controllers, models, and utilities
- Testing APIs using Postman
- Working with Git branches, commits, and pull requests

## Author

**Mehak Gupta**

B.Tech Computer Science and Engineering

[GitHub Profile](https://github.com/mehakguptaptk)