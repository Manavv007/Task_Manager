# 🧠 Task Manager

A full-stack **Task Manager** web application that monitors and manages system processes in real-time.  
Built using **React.js**, **Express.js**, and **Systeminformation**, it allows users to visualize CPU, memory, and network usage, and even terminate running processes directly from the browser.

---

## 🚀 Features

- 💻 **Real-Time System Monitoring** – Displays live CPU, memory, and network stats.
- ⚙️ **Process Management** – View all active processes with their PID, name, CPU, and memory usage.
- 🔪 **Kill Processes** – End any running process instantly from the interface.
- 🎨 **Modern UI** – Designed with Tailwind CSS for a clean, responsive look.
- 🔄 **Auto Refresh** – System stats and process list update dynamically.

---

## 🏗️ Tech Stack

### **Frontend**
- React.js  
- Tailwind CSS  
- Recharts (for graphs and charts)

### **Backend**
- Node.js  
- Express.js  
- Systeminformation (for hardware/process data)

---

## ⚙️ Installation & Setup

### **1. Clone the repository**
```bash
git clone https://github.com/Manavv007/Task_Manager.git
cd Task_Manager
2. Install dependencies
For the backend:

bash
Copy code
cd backend
npm install
For the frontend:

bash
Copy code
cd frontend
npm install
3. Run the project
Open two terminals:

Backend:

bash
Copy code
cd backend
node server.js
Frontend:

bash
Copy code
cd frontend
npm start
Then open your browser and go to:
👉 http://localhost:3000

🧩 Project Structure
pgsql
Copy code
Task_Manager/
│
├── backend/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   ├── public/
│   └── package.json
│
└── README.md
📸 Demo
Add screenshots or GIFs of your app running here once hosted.

⚠️ Notes
Run the backend as Administrator (especially on Windows) to allow process termination.

System data might vary depending on user permissions.

💡 Future Enhancements
🔒 Add user authentication

📊 Add historical usage tracking

🌐 Cross-platform build

🧠 AI-based resource optimization suggestions

👨‍💻 Author
Manav Bhavsar
📍 PDPU University
📧 bhavsarmanav14@gmail.com
🔗 GitHub Profile

⭐ If you like this project, give it a star!
