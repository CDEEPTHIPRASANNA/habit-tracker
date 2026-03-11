# Habit Tracker 

A mobile-style **Habit Tracker web app** built with React and Tailwind CSS.  
Users can add habits, mark them as done for today, see streaks, and track their daily progress.  
Data is stored in the browser using `localStorage`.

---

## Features

-  **Add new habits** - e.g., "Study 1 hour", "Apply 3 jobs", anything you want to track
-  **Mark habits done/pending** - Toggle completion status with one click
-  **Streak counter** - Automatically tracks consecutive days of completion for each habit
-  **Daily progress** - See how many habits completed today and percentage
-  **Local data persistence** - All habits saved to browser `localStorage`, survives page refresh
-  **Delete habits** - Remove habits you no longer need
-  **Clean mobile-first UI** - Beautiful rounded cards, emerald accents, responsive design

---

## Tech Stack

- **React 18** - Component-based UI with Hooks (useState, useEffect)
- **Vite 7** - Fast build tool and dev server
- **Tailwind CSS 4** - Utility-first styling
- **JavaScript (ES6+)** - Modern JavaScript
- **localStorage** - Browser-based data persistence (no backend needed)

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/habit-tracker.git
cd habit-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4. Build for production

```bash
npm run build
```

Output goes to `dist/` folder.

---

## Project Structure

```
src/
  components/
    HomeScreen.jsx       # Main UI: header, progress card, add form, habit list, buttons
  utils/
    habitStorage.js      # localStorage helper: loadHabits(), saveHabits()
  App.jsx                # Root wrapper with styling
  main.jsx               # React entry point
  style.css              # Tailwind directives
```

---

## How It Works

1. **First load**: App creates 2 sample habits to get you started
2. **State management**: Habits stored in React `useState`
3. **User actions**: Add, toggle, or delete habits
4. **Auto-save**: Each action saves the full habits list to localStorage
5. **Persistence**: On refresh, habits are restored from localStorage
6. **No backend**: Everything runs client-side in the browser

### Data Structure

Each habit object:
```javascript
{
  id: 1234567890,        // Unique timestamp ID
  name: "Study 1 hour",  // Habit name
  doneToday: false,      // Completion status
  streak: 5              // Days in a row completed
}
```

---

## Usage Example

1. **Add a habit**: Type "Meditate 10 minutes"  Click "Add"
2. **Mark complete**: Click "Pending" button  Changes to "Done" (green)
3. **See progress**: Progress card shows "3/5 habits" and "60% completed"
4. **Track streaks**: Each habit shows "X day streak" below the name
5. **Delete**: Click "Delete" to remove a habit permanently

---

## Components Breakdown

### HomeScreen.jsx (161 lines)
- `useState([])` - Manage habits list
- `useState("")` - Manage form input
- `useEffect()` - Load habits on first mount
- `toggleHabit(id)` - Mark done/pending + increment streak
- `deleteHabit(id)` - Remove habit
- `addHabit(e)` - Form handler with validation
- Renders: header, progress card, add form, habit list, buttons

### habitStorage.js (9 lines)
- `loadHabits()` - Get habits from localStorage
- `saveHabits(habits)` - Save habits to localStorage

---

## Design System

### Colors
- **Emerald-500** (#10b981) - Primary (done habits, buttons)
- **Slate-900** - Dark text
- **Slate-500** - Secondary text
- **Red-500** - Delete button
- **White** - Cards
- **Slate-50** - Backgrounds

### Components
- Rounded cards (rounded-2xl) with soft shadows
- Clean inputs with focus rings
- Button states (done/pending, hover effects)
- Mobile-first responsive layout

---

## Future Enhancements

-  Calendar view - See habits by date/month
-  Notifications - Remind users at specific times
-  User accounts - Cloud sync, multiple devices
-  Dark mode - Toggle theme
-  Statistics - Charts and trends
-  Achievements - Badges for milestones
-  Mobile app - React Native version

---

## Performance

- **Client-side only** - No HTTP requests or server needed
- **Small bundle** - Vite optimized build
- **Fast load** - localStorage access instant
- **Responsive** - Works on mobile, tablet, desktop

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

(Any modern browser with ES6 and localStorage support)

---

## License

MIT

---

## Author

Built as a portfolio project to demonstrate:
- React Hooks mastery (useState, useEffect)
- Component architecture
- State management patterns
- Tailwind CSS responsive design
- localStorage integration
- Clean, maintainable code

---

## Questions?

Feel free to open an issue or check the code in `src/components/HomeScreen.jsx`.

Happy habit tracking! 
