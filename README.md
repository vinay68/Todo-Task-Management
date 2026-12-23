📝 ToDo Task Management

A simple and user-friendly **ToDo Task Management Application** developed using React.js, Python Django REST Framework, and MySQL.

This application helps users organize and manage their daily tasks. Users can add new tasks, view tasks, edit task details, mark tasks as completed, undo completed tasks, and delete tasks.

🚀 Project Overview

The project follows a frontend and backend architecture.

- **Frontend:** React.js provides the user interface.
- **Backend:** Django REST Framework handles API requests and business logic.
- **Database:** MySQL stores task information.
- **API Integration:** Axios connects the React frontend with the Django backend.

🛠️ Technologies Used

Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

Backend
- Python
- Django
- Django REST Framework
- REST API

Database
- MySQL
- MySQL Workbench

Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub

✨ Features

1. **Add Task** – Add new tasks to the task list.
2. **View Tasks** – Display all available tasks.
3. **Edit Task** – Update existing task details.
4. **Delete Task** – Remove unwanted tasks.
5. **Complete Task** – Change task status from Pending to Completed.
6. **Undo Task** – Change completed task status back to Pending.
7. **REST API Integration** – Communicate between frontend and backend using Axios.
8. **MySQL Database** – Store task information permanently.

📂 Project Structure

```text
Todo-Task-Management/
│
├── Backend/
│   │
│   ├── Todolist/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── todo/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializer.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── Todolist.sql
│   └── manage.py
│
├── Frontend/
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/
│       │   │   ├── Heading.jsx
│       │   │   ├── Mainpage.jsx
│       │   │   └── Todolist.jsx
│       │   │
│       │   ├── css/
│       │   │   └── todolist.css
│       │   │
│       │   ├── App.jsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.jsx
│       │
│       ├── package.json
│       ├── package-lock.json
│       ├── index.html
│       └── vite.config.js
│
└── README.md
```

⚙️ Backend Setup (Django)

Step 1: Navigate to Backend Folder

```bash
cd Backend
```

Step 2: Create Virtual Environment

```bash
python -m venv venv
```

Step 3: Activate Virtual Environment

For Windows:

```bash
venv\Scripts\activate
```

Step 4: Install Required Packages

```bash
pip install django djangorestframework django-cors-headers mysqlclient
```

Step 5: Configure MySQL Database

Open MySQL Workbench and execute the following SQL commands:

```sql
CREATE DATABASE Todolist;
USE Todolist;
```

Step 6: Configure Database Settings

Open `Todolist/settings.py` and configure the MySQL database.

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'Todolist',
        'USER': 'root',
        'PASSWORD': 'your_mysql_password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

Step 7: Apply Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

Step 8: Run Backend Server

```bash
python manage.py runserver
```

Backend server will start at:

`http://127.0.0.1:8000/`

⚛️ Frontend Setup (React)

Step 1: Navigate to Frontend Folder

Open another terminal:

```bash
cd Frontend/frontend
```

Step 2: Install Dependencies

```bash
npm install
```

Step 3: Run React Development Server

```bash
npm run dev
```

Frontend application will start at:

`http://localhost:5173/`

🔗 REST API Endpoints

The Django backend provides REST APIs to manage tasks.

**Base URL:**

`http://127.0.0.1:8000/todo/`

| HTTP Method | API Endpoint | Description |
|---|---|---|
| GET | `/todo/task/` | Retrieve all tasks |
| POST | `/todo/task/` | Create a new task |
| GET | `/todo/task/<id>/` | Retrieve a particular task |
| PUT | `/todo/task/<id>/` | Update entire task |
| PATCH | `/todo/task/<id>/` | Partially update a task |
| DELETE | `/todo/task/<id>/` | Delete a task |

📡 API Integration Using Axios

The React frontend uses Axios to communicate with the Django REST API.

**API URL:**

```javascript
let apiurl = "http://127.0.0.1:8000/todo/task/";
```

**Axios Methods Used:**

- `axios.get()` – Retrieve tasks.
- `axios.post()` – Add new tasks.
- `axios.patch()` – Update task details and status.
- `axios.delete()` – Delete tasks.

🗄️ Database Structure

**Database Name:** Todolist

Task Table

| Field | Data Type | Description |
|---|---|---|
| id | AutoField | Primary key |
| title | CharField | Task title |
| description | TextField | Task description |
| status | CharField | Pending / Completed |
| created_at | DateTimeField | Task creation date and time |

**Default Task Status:**
- Pending
- Completed

▶️ How to Run the Complete Project

Run the backend and frontend in two separate terminals.

**Terminal 1 – Django Backend**

```bash
cd Backend
venv\Scripts\activate
python manage.py runserver
```

**Terminal 2 – React Frontend**

```bash
cd Frontend/frontend
npm run dev
```

Open your browser and visit:

`http://localhost:5173/`

Now you can manage your daily tasks using the ToDo Task Management application.

🎯 Project Objective

The main objective of this project is to develop a task management application while learning full-stack development, REST API integration, CRUD operations, and database connectivity using React.js, Django REST Framework, and MySQL.

👨‍💻 Author

**Vinay Challa**

B.Tech Graduate | Python Full Stack Developer

**Technologies:** Python | Django | React.js | JavaScript | MySQL

