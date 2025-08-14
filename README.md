# 📝 Todo List App | Tobi's Style 😎 – Version 2 (React Edition)

A **modern, stylish, and responsive** Todo List web app built with **React, TailwindCSS, and Moment.js**.
Easily organize your tasks, categorize them, set priorities, and see exactly when you created each one (e.g., **“2 mins ago”**).
Your todos are stored **locally** in your browser with `localStorage`, so they’ll always be there when you come back.

---

## ✨ Features

* **Add Todos** – Quickly add new tasks with title, category, priority, and optional description.
* **Category Tags** – Organize todos by **Work**, **Personal**, or **Ideas**.
* **Priority Levels** – Visual priority badges (**High**, **Medium**, **Low**) with color-coded borders.
* **Human-Readable Timestamps** – See both the exact creation time (**AM/PM**) and relative time (**“5 mins ago”**).
* **Delete Todos** – Remove tasks instantly with a single click.
* **Persistent Storage** – All tasks are saved with `localStorage` and remain after refreshing or closing the browser.
* **Responsive Design** – Works beautifully on **mobile, tablet, and desktop**.
* **Empty State UI** – A friendly placeholder when there are no todos.

---

## 🚀 Demo

**Live Demo:** *Coming soon...*

---

## 📂 Project Structure

```text
todo-list-app-v2/
│
├── src/
│   ├── components/
│   │   ├── NoteForm.jsx        # Form for creating new todos
│   │   ├── NoteList.jsx        # Displays all todos
│   │   ├── inputs/             # Reusable input components
│   │
│   ├── App.jsx                 # Main app logic
│   ├── index.css               # TailwindCSS styles
│   ├── main.jsx                # React entry point
│
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🛠️ Getting Started

### 1) Clone or Download

```bash
git clone https://github.com/tobilobacodes00/todo-list-app-v2.git
cd todo-list-app-v2
```

### 2) Install Dependencies

```bash
npm install
```

### 3) Run Locally

```bash
npm run dev
```

Open your browser and go to **[http://localhost:5173](http://localhost:5173)** (or the port shown in your terminal).

---

## 📝 Usage

### Add a Todo

Click **"Add New Todo"**, fill in the title, category, and priority, then click **Add Todo**.

### View Creation Time

Each todo shows the exact time `h:mm A` and the relative time `(5 mins ago)`.

### Delete a Todo

Click the **🗑 Delete** button to remove it instantly.

### Persistent Storage

All todos are saved automatically in your browser with `localStorage`.

---

## 📱 Responsive Design

* **Mobile:** Stacked layout with large, tap-friendly buttons.
* **Tablet/Desktop:** Side-by-side form and list with clean spacing.

---

## 🔒 Privacy

* All data is stored locally in your browser using `localStorage`.
* No external database or server is involved.

---

## 🧑‍💻 Code Overview

* **React** – UI components and state management with hooks.
* **TailwindCSS** – Fast and responsive styling.
* **Moment.js** – Human-readable timestamps and AM/PM formatting.
* **localStorage** – Offline data persistence.

---

## 🎨 Customization

* Change categories or priority levels in `NoteForm.jsx`.
* Adjust Tailwind styles in `index.css` or `tailwind.config.js`.
* Replace icons via `react-icons`.

---

## 🙏 Credits

* Built with ❤️ by **tobilobaCodes**
* Icons from **React Icons**
* Date handling with **Moment.js**

---

## 📃 License

This project is open source and available under the **MIT License**.

````markdown
//Write all this in md format
``` 
````
