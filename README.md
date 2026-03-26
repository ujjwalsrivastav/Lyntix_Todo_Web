# Lyntix_Todo_Web
Created the Lyntix To-Do Application( Build a To-Do application with create, update, deadline extension, and pagination features).



# Todo Web Application

A modern, full-stack Todo application with authentication, task management, pagination, and a premium dark UI featuring glassmorphism.

## Features

- **Authentication**: JWT-based user signup and login.
- **Task Management**: Create, view, update, and delete tasks.
- **Pagination & Sorting**: Manage large lists of tasks effortlessly.
- **Responsive UI**: Built with Angular and Bootstrap, tailored for performance and aesthetics.
- **RESTful API**: Node.js and Express backend.
- **Database**: MongoDB for scalable data storage.

## Tech Stack

- **Frontend**: Angular 21, Bootstrap, SCSS
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Security**: bcrypt (password hashing), jsonwebtoken (JWT)

---

## Prerequisites

Before setting up the project, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [MongoDB](https://www.mongodb.com/) (running locally on port `27017` or a cloud instance like MongoDB Atlas)
- [Angular CLI](https://angular.dev/tools/cli) (optional, but helpful for development via `npm install -g @angular/cli`)

---

## Setup Instructions

### 1. Database Setup
Make sure you have MongoDB running on your local machine. By default, the application connects to `mongodb://localhost:27017/hotelbooking` (as defined in the provided `.env`). Make sure the database service is active before starting the backend.

### 2. Backend Setup
The backend handles the API and database connections.

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Configure the environment variables. Ensure the `.env` file in the `backend` directory contains:
   ```env
   PORT=3000
   DB_CONNECTION_STRING=mongodb://localhost:27017
   DB_NAME=TodoDb
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```
   *The server should now be running on `http://localhost:3000`.*

### 3. Frontend Setup
The frontend is an Angular application that communicates with the backend API.

1. Open a new terminal window/tab and navigate to the `ui` directory:
   ```bash
   cd ui
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Angular development server:
   ```bash
   npm start
   ```
   *The application should now be accessible at `http://localhost:4200`.*

---

## Development

- **Backend**: Changes to backend files might require a server restart unless you install and use `nodemon`. 
- **Frontend**: Angular's dev server supports live-reloading. Any changes to `ui/src/` will automatically refresh the browser.

## Troubleshooting

- **MongoDB Errors**: If the backend fails to connect to the database, ensure your local MongoDB instance is running, or update the `DB_CONNECTION_STRING` in `backend/.env` with your correct database URI.
- **Port Conflicts**: If port 3000 or 4200 is already in use, you can update the backend's `PORT` in `.env` and run the frontend with a different port via `ng serve --port 4201`. Just ensure API requests from active frontend instances are routed optimally.

