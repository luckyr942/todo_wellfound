# ✅ TaskFlow — React Native To-Do App

A feature-rich, beautifully designed To-Do application built with **React Native CLI + TypeScript**, featuring Firebase Authentication, smart task sorting, categories, and an elegant dark UI.

---

## 🚀 Features

### Core
- 🔐 User Registration & Login (Firebase Auth)
- ➕ Add tasks with title, description, date-time, deadline & priority
- ✔️ Mark tasks as completed
- 🗑️ Delete tasks
- 📋 View tasks with status indicators

### Bonus Features
- 🧠 **Smart Sort Algorithm** — combines priority, deadline proximity, and completion status
- 🏷️ **Task Categories** — Work, Personal, Health, Finance, Other
- 🔍 **Filter & Sort UI** — filter by category/status, sort by date/priority
- 🎨 **Premium Dark UI** — glassmorphism, gradient accents, smooth animations
- 📊 **Dashboard stats** — task completion metrics

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native CLI |
| Language | TypeScript |
| Auth | Firebase Authentication |
| Storage | AsyncStorage + Firebase Firestore |
| State | React Context API + useReducer |
| Navigation | React Navigation v6 |
| Icons | React Native Vector Icons |
| Animations | React Native Animated API |

---

## 📦 Setup & Installation

### Prerequisites
- Node.js >= 18
- React Native CLI environment set up
- Android Studio / Xcode

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd TodoApp
npm install
```

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Enable **Firestore Database**
5. Download `google-services.json` → place in `android/app/`
6. Download `GoogleService-Info.plist` → place in `ios/`
7. Update `src/config/firebase.ts` with your Firebase config

### 3. iOS Setup
```bash
cd ios && pod install && cd ..
npx react-native run-ios
```

### 4. Android Setup
```bash
npx react-native run-android
```

---

## 📁 Project Structure

```
src/
├── config/
│   └── firebase.ts          # Firebase configuration
├── context/
│   ├── AuthContext.tsx       # Authentication state
│   └── TaskContext.tsx       # Task state management
├── navigation/
│   └── AppNavigator.tsx      # Navigation stack
├── screens/
│   ├── LoginScreen.tsx       # Login UI
│   ├── RegisterScreen.tsx    # Registration UI
│   ├── HomeScreen.tsx        # Task list dashboard
│   └── AddTaskScreen.tsx     # Add/Edit task form
├── components/
│   ├── TaskCard.tsx          # Individual task card
│   ├── FilterBar.tsx         # Filter & sort controls
│   └── StatsBar.tsx          # Completion statistics
├── utils/
│   └── taskSorter.ts         # Smart sort algorithm
└── types/
    └── index.ts              # TypeScript type definitions
```

---

## 🧠 Smart Sort Algorithm

Tasks are sorted using a weighted score:

```
score = (priorityWeight × 0.4) + (deadlineScore × 0.4) + (ageScore × 0.2)
```

- **Priority** — High=3, Medium=2, Low=1
- **Deadline** — Closer deadlines score higher (exponential decay)
- **Age** — Older tasks get slight priority boost
- Completed tasks always sink to the bottom

---

## 📸 Screens

1. **Login / Register** — Clean auth flow with validation
2. **Home Dashboard** — Stats bar + filterable task list
3. **Add Task** — Rich form with category, priority, deadline pickers

---

## 👨‍💻 Author

Lucky Raj  
Email: lucky@example.com
