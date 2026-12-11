# TaskFlow – MERN Stack Task Management Application

## 1. Project Description

**TaskFlow** is a full-stack task management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users organize their daily activities, manage tasks, set priorities, track progress, and monitor task completion through a simple and responsive dashboard.

The main objective of this project is to demonstrate full-stack development skills, REST API integration, database management, component-based architecture, and CRUD operations.

## 2. Features and Functionality

- **Create Tasks:** Add new tasks with titles, descriptions, priorities, and due dates.
- **View Tasks:** Display all available tasks.
- **Update Tasks:** Edit existing task details.
- **Delete Tasks:** Remove unwanted tasks.
- **Priority Management:** Assign Low, Medium, or High priority.
- **Status Tracking:** Track tasks as Pending, In Progress, or Completed.
- **Search Functionality:** Search tasks using task titles.
- **Filter Functionality:** Filter tasks based on status and priority.
- **Dashboard:** View total, pending, in-progress, and completed task statistics.
- **Due Date Management:** Assign due dates to individual tasks.
- **Responsive Design:** Access the application on desktop and mobile devices.
- **Validation and Error Handling:** Handle invalid inputs, missing tasks, and API errors.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- RESTful APIs

### Database
- MongoDB
- Mongoose ODM

### Development Tools
- Visual Studio Code
- Code0 VS Code Extension
- Git
- GitHub
- Postman

## 4. Application Architecture

TaskFlow follows a client-server architecture.

The React frontend communicates with the Express backend through REST APIs. The backend processes requests, validates data, and interacts with MongoDB using Mongoose.

### Project Structure

```text
taskflow-mern/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

### Application Workflow

1. Users interact with the React frontend.
2. React sends HTTP requests using Axios.
3. Express.js receives and processes API requests.
4. Mongoose communicates with MongoDB.
5. MongoDB stores and retrieves task information.
6. The backend returns JSON responses.
7. React updates the interface with the retrieved data.

### REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 5. Setup and Installation Instructions

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd taskflow-mern
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

For a local MongoDB installation, you can use:

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 6. Instructions to Run the Application

### Start the Backend Server

Open a terminal:

```bash
cd backend
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### Start the Frontend Application

Open another terminal:

```bash
cd frontend
npm run dev
```

The frontend application runs at:

`http://localhost:5173`

Open the frontend URL in your browser to access TaskFlow.

### Verify Backend

Visit:

`http://localhost:5000/`

Expected response:

```json
{
  "message": "TaskFlow API is running"
}
```

## 7. Screenshots and Demonstration

Screenshots of the application can be added below after running the project.

### Dashboard

![TaskFlow Dashboard](screenshots/dashboard.png)

### Create Task

![Create Task](screenshots/create-task.png)

### Task Management

![Task Management](screenshots/task-management.png)

**Note:** Replace these screenshot paths with actual screenshots committed to the repository.

### Demo Video

Add your demonstration video link here if available.

## 8. AI Development Experience – Code0

During the development of TaskFlow, Code0, the AI-powered VS Code extension, was used as a development assistant.

It helped support the development process by providing suggestions for application architecture, React component development, backend API implementation, database integration, and debugging.

AI-generated suggestions were reviewed and independently verified before being incorporated into the application.

The use of Code0 supported development productivity while maintaining independent understanding and verification of the application functionality.

## 9. Specific Development Activities Using Code0

The following activities describe how Code0 was used during development:

### 1. Application Architecture and Project Structure
- Used Code0 to assist in understanding the MERN stack architecture.
- Reviewed suggestions for organizing frontend and backend folders.
- Independently verified the separation of React components, API routes, models, and middleware.
- **Outcome:** Established a structured and maintainable project architecture.

### 2. React Component Development
- Used Code0 to assist with developing reusable React components.
- Worked on dashboard statistics, task forms, and task listing components.
- Independently checked component rendering, state updates, and form interactions.
- **Outcome:** Developed reusable components and an interactive user interface.

### 3. REST API Development
- Used Code0 to assist with Express.js API implementation.
- Worked on GET, POST, PUT, and DELETE operations.
- Independently verified API requests and JSON responses.
- **Outcome:** Implemented RESTful endpoints for task management.

### 4. MongoDB Integration
- Used Code0 to assist with Mongoose schema creation and database integration.
- Reviewed task fields, validation rules, and database operations.
- Independently verified MongoDB document creation, retrieval, updating, and deletion.
- **Outcome:** Integrated MongoDB for persistent task storage.

### 5. Debugging and Code Improvement
- Used Code0 to assist in identifying potential errors and improving code readability.
- Reviewed suggestions related to API error handling and frontend-backend integration.
- Independently tested application workflows after implementing changes.
- **Outcome:** Improved application reliability and code maintainability.

*Note: These activities should reflect the actual Code0 prompts, suggestions, and verification performed during development.*

## 10. Testing and Validation

The following workflows are intended to be tested before submission:

| Test Case | Expected Result |
|---|---|
| Create a task | Task should be saved in MongoDB |
| View tasks | All tasks should be displayed |
| Edit a task | Updated information should be displayed |
| Delete a task | Task should be removed |
| Search tasks | Matching tasks should be displayed |
| Filter by status | Tasks should match selected status |
| Filter by priority | Tasks should match selected priority |
| Update task status | New status should be saved |
| Invalid task title | Validation error should be returned |
| Invalid task ID | Appropriate error response should be returned |

## Known Limitations

- User authentication and authorization are not implemented.
- Tasks are currently shared across users.
- Email and push notifications are not supported.
- Recurring task functionality is not available.

## Future Enhancements

- User registration and login.
- Individual user task management.
- Task categories and labels.
- Email notifications and reminders.
- Task sorting and pagination.
- Deployment using cloud hosting services.





## License

This project is developed for educational and technical assessment purposes.
