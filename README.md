# 📊 Financial Dashboard

A modern and responsive financial dashboard built using **Vite + React + TypeScript + Tailwind CSS**.
This application allows users to manage transactions, visualize financial data, and gain insights with a clean and interactive UI.

---

## 🚀 Features

### 📌 Transaction Management

* Add, edit, and delete transactions
* Inline editing in table
* Input validation for clean data
* Search transactions by category

### 🔃 Sorting & Filtering

* Column-based sorting (Date, Category, Amount, Type)
* 3-state sorting (Ascending → Descending → Default)
* Real-time filtering

---

### 📈 Dashboard & Insights

* Total Balance, Income, and Expenses cards
* Monthly balance trend (Line Chart)
* Category-wise expense breakdown (Pie Chart)
* Highest spending category detection
* Monthly expense comparison (increase/decrease)

---

### 🌙 UI & UX

* Light / Dark mode with CSS variables
* Scroll-based header (hide on scroll down, show on scroll up)
* Responsive layout
* Clean UI with Tailwind CSS

---

### 💾 Data Persistence

* Data stored in **localStorage**

  * Transactions
  * User role (Viewer / Admin)
  * Theme preference
* State persists after reload

---

### 📤 Export Features

* Export transactions as:

  * JSON
  * CSV (Excel compatible)

---

## 🛠️ Tech Stack

* **Frontend:** React + TypeScript
* **Build Tool:** Vite
* **Styling:** Tailwind CSS v4
* **Charts:** Recharts
* **Animations:** Framer Motion
* **State Management:** React Hooks + Context API
* **Storage:** localStorage

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/WBDevVivek/ZorvynTaskFinancialDashboard.git
cd ZorvynTaskFinancialDashboard
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Run development server

```bash
npm run dev
```

👉 Open in browser:
`http://localhost:5173`

---

### 4️⃣ Build for production

```bash
npm run build
```

---

## 📂 Project Structure

```bash
src/
│
├── allCards/                 # Dashboard UI sections
│   ├── ChartsCards.tsx
│   ├── HeaderCards.tsx
│   ├── InsightsCards.tsx
│   ├── SummaryCards.tsx
│   └── TransactionsCards.tsx
│
├── components/              # Reusable UI components
│   ├── ButtonComp.tsx
│   ├── CardComp.tsx
│   └── IconComp.tsx
│
├── context/                 # Global state management
│   ├── useZorvynContextState.ts
│   └── ZorvynContextProvider.tsx
│
├── data/                    # Static data & helpers
│   ├── data.ts
│   ├── icon.tsx
│   ├── localStorage.ts
│   └── typesData.ts
│
├── App.tsx                  # Main application logic
├── main.tsx                 # Entry point
└── index.css                # Global styles (Tailwind + variables)
```

---

## 🧠 Approach & Architecture

### 🔹 Modular Component Design

* UI divided into logical sections (`allCards`)
* Reusable components for consistency
* Clean separation of concerns

---

### 🔹 State Management

* Context API for global state
* `useState` + `useEffect` for logic handling
* Centralized state for:

  * Transactions
  * Role
  * Theme
  * Sorting & filtering

---

### 🔹 Data Processing

* Efficient use of:

  * `map()` → transformation
  * `filter()` → searching
  * `reduce()` → aggregations (totals, insights)

---

### 🔹 Persistence Strategy

* Custom utility for localStorage
* Auto-save on state change
* Safe parsing with fallback defaults

---

### 🔹 UI System (Design System)

* Tailwind CSS with **CSS variables**
* Light/Dark theme support
* Consistent colors, spacing, and borders

---

## 📌 Key Highlights

* Fully client-side application (no backend)
* Real-time data updates
* Clean and scalable folder structure
* Production-ready UI patterns
* Export functionality (CSV + JSON)

---

## 🚀 Future Improvements

* Import CSV / JSON
* Backend integration (Node.js / Firebase)
* Authentication system
* Advanced analytics dashboard
* Pagination & virtualization for large data

---

## 👨‍💻 Author

Developed by **Vivek Gawale**

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

---
