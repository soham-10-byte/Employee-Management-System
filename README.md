# 💼 Employee Management System (EMS)

A sleek, premium, dark-themed task assignment and status tracking dashboard designed to streamline workflow communication between administrators and team members. Built using **React 19**, **Vite**, and styled with **Tailwind CSS v4**, the application utilizes **React Context** for global state and persists all database states directly to browser **LocalStorage**.

---

## 🚀 Key Features

### 🔐 Dual-Role Authentication System
* **Admin Dashboard**: Full visibility across employee progress, task assignments, and workspace metrics.
* **Employee Dashboard**: Focused space showing progress bars, task list controls, and task acceptance workflows.
* **Persisted Session**: Employs browser session management to maintain login states during page refreshes.

### 📊 Admin Control Center
* **Create & Assign Tasks**: Input title, description, due date, category, and priority (High, Medium, Low) with a dynamic autocompletion system for employee lookup.
* **Team Overview Grid**: Real-time progress bar tracking for each employee showing the ratio of completed tasks to total assigned tasks.
* **Advanced Task Ledger**: Table containing search bars and status filters (All, New, In Progress, Completed, Failed) with the ability to delete tasks.

### ⚡ Employee Taskboard
* **Work Progression Workflow**:
  - `New`: Inbox tasks with a one-click **"Accept"** button.
  - `In Progress`: Active assignments with **"Complete"** and **"Failed"** action items.
  - `Completed / Failed`: Logged cards indicating permanent statuses.
* **➕ Dynamic Self-Task Creation**: Employees can open a slide-out modal panel to create and assign tasks to themselves, which sync instantly to their board and update the admin overview in real time.
* **Progress Meter**: Visual analytics banner showcasing task completion percentages.

### 🎨 Premium User Experience & Styling
* Vibrant HSL colors, dark modes, glassmorphic cards, and subtle radial gradient glows.
* Seamless micro-interactions (hover scales, smooth slide-ins, and button clicks).
* Native responsive layouts tailored for desktop, tablet, and mobile screens.

---

## 🛠️ Technology Stack

* **Frontend Library:** React 19 (Hooks: Context, State, Effect, Callback, Ref)
* **Build Tool:** Vite 8
* **Styling Engine:** Tailwind CSS v4
* **State Management:** React Context API
* **Database/Persistence:** Browser LocalStorage & SessionStorage

---

## 📦 Getting Started & Installation

Follow these steps to run the application locally on your machine.

### Prerequisites
* Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Clone the Repository
```bash
git clone https://github.com/soham-10-byte/Employee-Management-System.git
cd Employee-Management-System
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
The application will launch locally. Open your browser and navigate to the address shown in the terminal (typically `http://localhost:5173` or `http://localhost:5174`).

### 4. Build for Production
To generate a static build ready for hosting:
```bash
npm run build
npm run preview
```

---

## 🔑 Demo Credentials

To explore the dual-role dashboards, use the following credentials at login:

### 👤 Administrator
* **Email:** `admin@ems.com`
* **Password:** `admin123`

### 👥 Employees
| Name | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **Aryan Sharma** | `aryan@ems.com` | `aryan123` | Frontend Developer |
| **Priya Mehta** | `priya@ems.com` | `priya123` | Backend Developer |
| **Rohan Verma** | `rohan@ems.com` | `rohan123` | UI/UX Designer |
| **Sneha Patil** | `sneha@ems.com` | `sneha123` | QA Engineer |
| **Kabir Singh** | `kabir@ems.com` | `kabir123` | DevOps Engineer |

---

## 📂 Project Architecture

```
src/
├── components/
│   ├── Auth/           # Login screen component
│   ├── Dashboard/      # Admin and Employee dashboard views
│   └── TaskList/       # Task card variants (New, Accept, Complete, Fail) & Add Task Modal
├── context/            # AuthContext and TaskContext providers
├── other/              # Reusable sub-components (Header, CreateTask form, AllTask table)
├── utils/              # Seed data initializer & LocalStorage handlers
└── App.jsx             # Route routing & global providers container
```
