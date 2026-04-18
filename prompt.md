# Kanban Task Board - Project Prompt

## Project Overview

This is a **React-based Kanban Task Board** — a modern, lightweight task management application designed to help users organize their work visually. The app uses a classic Kanban-style board with three columns: To Do, In Progress, and Done.

## Core Purpose

To provide users with an intuitive, distraction-free task management interface that:
- Helps visualize workflow and task progress
- Allows quick task management (add, edit, move, delete)
- Supports priority-based task organization
- Offers flexibility through theme customization
- Persists data locally without requiring a backend

## Key Features

### 1. Task Management
- **Add Tasks**: Create new tasks with a simple input interface
- **Edit Tasks**: Modify task text directly on the card
- **Delete Tasks**: Remove tasks permanently
- **Move Tasks**: Drag tasks between columns (To Do → In Progress → Done)

### 2. Priority System
- **High Priority**: Marked in red - for urgent tasks
- **Medium Priority**: Marked in orange - for standard tasks
- **Low Priority**: Marked in green - for less urgent items

### 3. Search & Filter
- Real-time search functionality to quickly locate tasks
- Filters tasks across all columns based on search query
- Instant results as you type

### 4. Dual Theme System
- **Dark Mode (🌙)**: Professional Material Design with cool blue accents
  - Sophisticated elevation system
  - Best for extended work sessions
  - Reduces eye strain in low-light environments
- **Teal/Green Mode (🍃)**: Fresh, organic aesthetic
  - Nature-inspired color palette
  - Calm and focused atmosphere
  - Great for productivity and creativity

### 5. Data Persistence
- **LocalStorage Integration**: All tasks and preferences are saved
- **Theme Memory**: Your chosen theme persists across sessions
- **Zero Backend**: Everything stays on your device

## Technical Stack

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.4
- **Styling**: Pure CSS with CSS custom properties (variables)
- **State Management**: React Hooks (useState, useEffect)
- **Storage**: Browser LocalStorage API

## File Structure

```
kanban/
├── src/
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global styles & theme definitions
│   ├── main.jsx                # React entry point
│   ├── index.css               # Base CSS variables
│   └── components/
│       ├── Board.jsx           # Input section & board layout
│       ├── Board.css           # Board component styling
│       ├── Column.jsx          # Task column component
│       ├── Column.css          # Column styling
│       ├── TaskCard.jsx        # Individual task card
│       └── TaskCard.css        # Task card styling
├── public/                     # Static assets
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint rules
├── README.md                   # User guide
└── prompt.md                   # This file
```

## Design Principles

### 1. Minimalist & Clean
- Focus on essential features
- Avoid clutter and unnecessary UI elements
- Clear visual hierarchy

### 2. Responsive Design
- Works seamlessly on desktop and mobile
- Flexible grid layout
- Touch-friendly buttons and interactions

### 3. Accessibility
- High contrast text for readability
- Clear visual feedback on interactions
- Semantic HTML structure

### 4. Performance
- Fast load times with Vite
- Efficient React rendering
- Minimal bundle size

## User Workflows

### Workflow 1: Daily Planning
1. Open the app
2. Add all tasks for the day
3. Set priorities accordingly
4. Use Dark Mode for focused work
5. Tasks persist automatically

### Workflow 2: Sprint Management
1. Add tasks for the sprint
2. Move tasks to "In Progress" as work begins
3. Use search to find specific tasks quickly
4. Move completed tasks to "Done" column
5. Review progress at end of sprint

### Workflow 3: Theme Switching
1. Click the theme toggle button (top right)
2. Instantly switch between Dark Mode and Teal/Green Mode
3. Preference is automatically saved
4. Your theme choice persists on next visit

## Development Guidelines

### Adding New Features

**Example: Adding a Due Date Feature**
```
1. Add date field to task object
2. Update TaskCard.jsx to display due date
3. Add styling in TaskCard.css
4. Persist date in localStorage with other task data
5. Update search to include date filtering
```

**Example: Adding a New Theme**
```
1. Define new CSS variable set in App.css (.app.theme-{name})
2. Add theme option to toggle function in App.jsx
3. Update theme-toggle button to show new theme name
4. Style all components with new theme variables
5. Test across all components
```

### Best Practices

- Use CSS variables for theming - makes adding new themes simple
- Keep components small and focused
- Use React hooks instead of class components
- Store all persistent data in localStorage with JSON.stringify/parse
- Test theme switching thoroughly on all components

## Future Enhancement Ideas

### Priority 1 (High Impact)
- Due dates for tasks
- Task categories/tags
- Completed tasks archive
- Keyboard shortcuts

### Priority 2 (Medium Impact)
- Task descriptions/notes
- Subtasks
- Task filtering by priority
- Undo/redo functionality

### Priority 3 (Nice to Have)
- Dark/light mode for each theme option
- Custom color themes
- Export tasks to CSV
- Import tasks from file
- Calendar view

## Troubleshooting

**Tasks not appearing after refresh?**
- Check if localStorage is enabled in your browser
- Look at browser console for any errors

**Theme not switching?**
- Clear localStorage and refresh
- Check if CSS variables are properly defined

**Search not working?**
- Verify input field has focus
- Check console for JavaScript errors

**Performance issues?**
- Reduce number of tasks
- Clear browser cache and localStorage
- Try closing other browser tabs

## Getting Help

When extending this project:
1. Check the component structure first
2. Look for similar implementations in existing code
3. Use browser DevTools to inspect styles
4. Test changes in both themes
5. Ensure data persists after page refresh

---

**Made with ❤️ for productivity and simplicity.**

Last Updated: April 2026
