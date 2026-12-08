# 🌍 Wanderlust – Travel Listing Web Application

Wanderlust is a full-stack, server-rendered travel listing web application inspired by platforms like Airbnb. It allows users to explore travel accommodations, view detailed property information, create and manage listings, and share their experiences through reviews.

Built using **Node.js, Express.js, MongoDB, Mongoose, and EJS**, the application demonstrates backend development concepts, RESTful routing, database relationships, server-side validation, session management, and middleware.

## ✨ Features

### 🏡 Listing Management
- Browse all available travel listings.
- View detailed information about individual listings.
- Create new travel listings.
- Edit existing listing details.
- Delete listings.

### ⭐ Review Management
- Add reviews and ratings to listings.
- Delete existing reviews.
- Maintain relationships between listings and reviews.

### 🔐 Backend & Server-Side Features
- RESTful routing using Express.js.
- MongoDB integration using Mongoose.
- Server-side data validation using Joi.
- Session management using Express Session.
- Flash messages for success and error notifications.
- Cookie-based session handling.
- Middleware for request processing and error handling.
- Method override to support PUT and DELETE requests.
- Custom error handling.

### 🎨 User Interface
- Server-side rendering using EJS.
- Reusable layouts and partials using EJS-Mate.
- Responsive interface using Bootstrap.
- Custom CSS styling.
- Client-side form validation.

### 🌱 Database Seeding
- Predefined sample travel listings.
- Initialize the database using the provided seed script.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 5 | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| EJS-Mate | Layout and partial management |
| Bootstrap | Responsive UI framework |
| CSS & JavaScript | Frontend styling and logic |
| Joi | Server-side validation |
| Express Session | Session management |
| Connect-Flash | Flash notifications |
| Method-Override | PUT and DELETE request handling |

## 📂 Project Structure

```text
Wanderlust/
│
├── init/
│   ├── data.js
│   └── index.js
│
├── models/
│   ├── listing.js
│   └── review.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
├── routes/
│   ├── listing.js
│   └── review.js
│
├── utils/
│
├── views/
│   ├── includes/
│   ├── layouts/
│   └── listings/
│
├── app.js
├── schema.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd Wanderlust
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running on your local machine.

The application currently uses the following database connection:

```text
mongodb://127.0.0.1:27017/wanderlust
```

### 5. Initialize the Database (Optional)

To insert sample travel listings:

```bash
node init/index.js
```

**Note:** The initialization script deletes existing listings in the `wanderlust` database before inserting sample data.

### 6. Run the Application

```bash
node app.js
```

### 7. Open in Browser

Visit:

http://localhost:8080

## 🚏 Application Routes

| HTTP Method | Route | Description |
|---|---|---|
| GET | `/listings` | Display all listings |
| GET | `/listings/new` | Display create-listing form |
| POST | `/listings` | Create a new listing |
| GET | `/listings/:id` | Display listing details |
| GET | `/listings/:id/edit` | Display edit-listing form |
| PUT | `/listings/:id` | Update a listing |
| DELETE | `/listings/:id` | Delete a listing |
| POST | `/listings/:id/reviews` | Add a review |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review |

## 🧠 Key Concepts

- MVC architecture.
- RESTful routing and CRUD operations.
- MongoDB and Mongoose.
- One-to-many database relationships.
- Server-side validation using Joi.
- Express middleware and error handling.
- Cookies and session management.
- Flash messages.
- Dynamic server-side rendering using EJS.
- Reusable layouts and partials.

## 🔮 Future Improvements

- Implement user authentication and authorization.
- Restrict listing and review operations to authenticated users.
- Improve session security and environment-based configuration.
- Add image upload functionality.
- Implement search, filtering, and sorting.
- Add automated testing.
- Deploy the application online.

## ⚠️ Development Notes

- MongoDB currently runs locally.
- The database URL and session secret are currently configured in the application.
- Authentication and authorization are not yet implemented.
- The application is currently intended for local development and learning purposes.

---

**Built with ❤️ using the MERN ecosystem and server-side rendering technologies.**