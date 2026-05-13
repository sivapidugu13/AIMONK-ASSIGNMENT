# AIMonk Full Stack Coding Assignment: Nested Tags Tree

This repository contains a full-stack web application featuring a recursive `TagView` component, built as part of the AIMonk technical assessment. The application allows users to manage a nested tag hierarchy with persistence in a SQL-based database.

## Overview
The project implements a tree data structure where each tag element has a `name` property and either a `children` Array or a `data` String.

## Core Features

* **Recursive TagView:** A component that renders nested children and text data recursively.
* **Dynamic Structure:** Clicking "Add Child" replaces a tag's data field with a new children array and an initial "New Child" tag.
* **In-Place Editing:** Both the `data` strings and tag names (Bonus Requirement) can be edited directly in the UI.
* **Collapsible Nodes:** Every tag element is collapsible recursively using a "v" or ">" button.
* **Data Persistence:** The tree hierarchy is saved to and loaded from a backend SQLite database.
* **JSON Export:** Generates a clean JSON structure of the current tree for use in the REST API.

## 🛠️ Tech Stack

* **Frontend:** React.js, Tailwind CSS.
* **Backend:** Python 3.x, FastAPI.
* **Database:** SQLite (SQL-based, chosen for ease of evaluation).
* **API Client:** Axios.

## 📂 Project Structure

```text
AIMONK-ASSIGNMENT/
├── backend/
│   ├── main.py               # FastAPI logic & Database models
│   ├── requirements.txt      # Backend dependencies
│   └── database.db           # SQLite database (Auto-generated)
├── frontend/
│   └── client/               
│       ├── public/
│       ├── src/
│       │   ├── App.js        # Main logic & Recursive Components
│       │   └── index.css     # Global styles
│       └── package.json      # Frontend dependencies
└── README.md                 # Project documentation
```

## 🏃 Setup & Execution

### 1. Backend Setup

Navigate to the backend folder:
```bash
cd backend
```

Create and activate a virtual environment:
```bash
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Start the FastAPI server:
```bash
uvicorn main:app --reload
```
*Backend is live at `http://localhost:8000`. You can view the API docs at `http://localhost:8000/docs`.*

### 2. Frontend Setup

Navigate to the `frontend/client` folder:
```bash
cd frontend/client
```

Install dependencies:
```bash
npm install
```

Start the React application:
```bash
npm start
```
*Frontend is live at `http://localhost:3000`.*

---

## 📝 Design Decisions

* **FastAPI:** Chosen for its modern, high-performance nature and automatic Swagger documentation.
* **Tailwind:** Used to ensure the UI renders perfectly with modern design aesthetics.
* **SQLite:** Chosen as the most suitable database for a portable coding assignment, allowing for a "zero-setup" evaluation.
* **Persistence Logic:** The application distinguishes between `POST` (new tree) and `PUT` (updating existing tree) based on the record ID.
