# 📋 Kanban Task Board

A simple, clean, and beautiful task management app built with React and Vite. Organize your work into columns (To Do, In Progress, Done) and stay focused on what matters.

## ✨ Features

- **Task Management**: Add, edit, delete, and move tasks between columns
- **Priority Levels**: Mark tasks as High, Medium, or Low priority
- **Search Functionality**: Quickly find tasks with the search bar
- **Dual Themes**: 
  - 🌙 **Dark Mode**: Professional Material Design with cool blue accents
  - 🍃 **Teal/Green Mode**: Fresh, organic aesthetic with nature-inspired colors
- **Smart Storage**: Your tasks and theme preference are saved locally, so they persist even after you close the browser
- **Smooth Interactions**: Responsive design that works great on desktop and mobile

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd kanban
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

Your app will be running at `http://localhost:5173/` — open it in your browser and you're ready to go!

## 🎨 How to Use

1. **Add a Task**: Type your task in the input field, select a priority level, and click "Add Task"
2. **Edit a Task**: Click on any task to edit its text
3. **Change Priority**: Use the priority button on each task card
4. **Move Between Columns**: Use the left/right arrow buttons to move tasks between columns
5. **Delete a Task**: Click the delete button (trash icon) to remove a task
6. **Search Tasks**: Use the search bar at the top to filter tasks in real-time
7. **Switch Themes**: Click the theme toggle button (🌙 or 🍃) in the top right to switch between dark mode and teal/green mode

## 📁 Project Structure

```
src/
├── App.jsx           # Main application component
├── App.css           # Global styles and theme definitions
├── components/
│   ├── Board.jsx     # Task input and board layout
│   ├── Board.css     # Board styling
│   ├── Column.jsx    # Column component for each status
│   ├── Column.css    # Column styling
│   ├── TaskCard.jsx  # Individual task card
│   └── TaskCard.css  # Task card styling
└── main.jsx          # Entry point
```

## 🛠️ Built With

- **React 19**: Modern UI library
- **Vite**: Lightning-fast build tool
- **CSS3**: Pure CSS with CSS variables for theming
- **LocalStorage**: Browser API for data persistence

## 💡 Tips

- Your tasks are automatically saved to localStorage, so you won't lose them if you accidentally close the tab
- The theme you select is also remembered, so you'll see your preferred theme next time you open the app
- Priority levels help you focus on what's urgent — use them wisely!

## 🎯 Future Ideas

- Add due dates to tasks
- Implement task categories or tags
- Export tasks to a file
- Add more theme options
- Implement task filtering by priority

---

# vercel deployment link 
kanban-two-pearl.vercel.app 

Made with ❤️ for productivity. Happy tasking! 🚀
