# 🥗 My Diet Planner

My Diet Planner is a simple web application that allows users to plan their daily meals, save recipes, and keep track of their diet history.

The application uses **Firebase Authentication** for user login and **Cloud Firestore** for storing diet information, allowing users to access their saved meals from different devices.

## 🌐 Live Website

**My Diet Planner:**  
https://vishwam1510-culer.github.io/Diet-Planner/

## ✨ Features

- 🔐 User authentication
- 📧 Email and password login
- 🔵 Google Sign-In
- 👤 Individual user accounts
- ➕ Add daily meals
- 📅 Select meal date
- ⏰ Add meal time
- 🍽️ Select meal type
- 🥕 Store ingredients
- 🍳 Store preparation/recipe
- 📖 View diet history
- 🔎 Filter meals by date
- 🗑️ Delete saved meals
- ☁️ Cloud storage using Firebase Firestore
- 💻 Access saved meals from multiple devices
- 🚪 Secure logout
- 💪 Vegetarian weight-gain meal suggestions
- 🇮🇳 Indian and Goan meal ideas

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Firebase Authentication
- Cloud Firestore
- Git
- GitHub
- GitHub Pages
- Visual Studio Code

## 🔥 Firebase Features

### Firebase Authentication

Firebase Authentication is used to provide:

- Email/password registration
- Email/password login
- Google Sign-In
- User session management
- Logout functionality

### Cloud Firestore

Cloud Firestore stores diet information separately for each authenticated user.

The data structure follows:

```text
users
└── userId
    └── diets
        ├── diet1
        ├── diet2
        └── diet3
```

Each diet entry can contain:

```text
Date
Meal Type
Food Name
Meal Time
Ingredients
Recipe
Created Time
```

## 💪 Weight Gain Meal Ideas

The website also provides vegetarian Indian and Goan weight-gain meal suggestions.

Some available meals include:

### 🌅 Breakfast

- Poha with Peanuts
- Banana Milkshake
- Sheera with Nuts

### 🍛 Lunch

- Rice, Dal & Bhaji
- Alsande Tonak & Rice
- Paneer Rice Bowl

### ☕ Evening Snacks

- Peanut Butter Banana Toast
- Sweet Potato Chaat

### 🌙 Dinner

- Chapati & Paneer Bhaji
- Vegetable Khichdi

Users can view the ingredients and preparation method and directly add suggested meals to their diet history.

## 📂 Project Structure

```text
Diet-Planner/
│
├── index.html
├── login.html
├── style.css
├── login.css
├── script.js
├── login.js
├── firebase-config.js
└── README.md
```

## 🚀 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/Vishwam1510-culer/Diet-Planner.git
```

### 2. Open the project

Open the project folder in **Visual Studio Code**.

### 3. Install Live Server

Install the **Live Server** extension in VS Code.

### 4. Start the application

Right-click:

```text
login.html
```

and select:

```text
Open with Live Server
```

The website should open at an address similar to:

```text
http://127.0.0.1:5500/login.html
```

> Firebase Authentication must have the local domain authorized for Google Sign-In to work during local development.

## 🔐 User Data

Each authenticated user's diet information is stored separately in Firestore using their Firebase user ID.

This means one user cannot normally see another user's diet history when the Firestore security rules are configured correctly.

## 📱 Multi-Device Access

Because diet information is stored in Cloud Firestore instead of only in browser local storage, users can access their diet history from different devices.

For example:

```text
Login on Laptop
      ↓
Add Meal
      ↓
Saved to Firestore
      ↓
Login with Same Account on Phone
      ↓
View Saved Meal
```

## 🎯 Purpose of the Project

The purpose of My Diet Planner is to provide a simple and easy-to-use platform for keeping track of daily meals and recipes.

The project also demonstrates the integration of a frontend web application with Firebase Authentication and a cloud database.

## 🔮 Future Improvements

Possible future improvements include:

- 📊 Daily calorie tracking
- ⚖️ BMI calculator
- 🎯 Personalized diet goals
- 📈 Weight progress tracking
- 🔔 Meal reminders
- 🔍 Search meals
- 🥗 More diet categories
- 📱 Improved mobile interface
- 📊 Nutrition statistics and charts
- 🧠 Personalized meal recommendations

## 👨‍💻 Author

**Vishwam**

GitHub:  
https://github.com/Vishwam1510-culer

## 📄 License

This project was created for learning and educational purposes.
