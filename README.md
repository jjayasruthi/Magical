# ✨ Magical – Beauty Product Recommendation System

Magical is a full-stack beauty product recommendation web application that helps users explore makeup and skincare products and find suitable skincare recommendations based on their skin type, skin concerns, and budget.

## 🌸 Features

- **Home Page:** Attractive interface with a pink-themed design and 3D background.
- **Makeup Products:** Browse makeup products with images, prices, and ratings.
- **Skincare Products:** Explore skincare products.
- **Beauty Recommendations:** Get product suggestions based on skin type, skin concerns, and budget using rule-based filtering.
- **Shopping Cart:** Add products, update quantities, remove products, and calculate the total price.
- **Database Integration:** Store and retrieve product information using MySQL.
- **REST API:** Perform product operations using Spring Boot.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite
- React Router

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST API

**Database**
- MySQL

**Tools**
- Visual Studio Code
- Postman
- Git
- GitHub

## 📂 Project Structure

```text
Magical/
├── backend/
│   └── src/
├── frontend/
│   ├── public/
│   │   └── images/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── pages/
│       └── services/
└── README.md
```

## ⚙️ How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/jjayasruthi/Magical.git
cd Magical
```

### 2. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

### 3. Run the Backend

- Open the backend folder.
- Configure your MySQL database connection in `application.properties`.
- Create the `magical_db` database in MySQL.
- Start the Spring Boot application using `BackendApplication.java` or:

```bash
cd backend
.\mvnw spring-boot:run
```

The backend API runs on:

`http://localhost:8081`

### 4. API Endpoint

```text
GET     /api/products
GET     /api/products/{id}
POST    /api/products
PUT     /api/products/{id}
DELETE  /api/products/{id}
```

## 🎯 Project Objective

The objective of Magical is to build a user-friendly beauty shopping application that combines product browsing, personalized rule-based recommendations, and shopping cart functionality using full-stack development technologies.

## 👩‍💻 Developer

**Jaya Sruthi J**

GitHub: https://github.com/jjayasruthi

---

*Magical – Your Beauty, Your Choice!* 💗