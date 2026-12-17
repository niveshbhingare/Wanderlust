# 🌍 Wanderlust – Travel Listing Web Application

Wanderlust is a full-stack, server-rendered travel listing web application inspired by platforms like Airbnb. It allows users to explore travel accommodations, view detailed property information, create and manage listings, and share their experiences through reviews.

Built using **Node.js, Express.js, MongoDB, Mongoose, and EJS**, the application demonstrates backend development concepts, RESTful routing, database relationships, server-side validation, session management, and middleware.

## ✨ Features

### 🔐 User Authentication & Authorization
- User registration (`/signup`) with automatic login upon signup.
- User login (`/login`) using Passport Local Strategy with redirect-back support to the originally requested page.
- User logout (`/logout`) via Passport session termination.
- Route protection middleware (`isLoggedin`, `isOwner`, `isReviewAuthor`) to restrict listing and review mutations.
- Ownership tracking for listings (`owner`) and reviews (`author`).

### 🏡 Listing Management
- Browse all available travel listings.
- View detailed information about individual listings, including the listing owner.
- Create new travel listings (authenticated users only).
- Edit and delete existing listings (listing owners only).

### ⭐ Review Management
- Add reviews and ratings to listings (authenticated users only).
- Delete existing reviews (review authors only).
- Maintain relationships between listings, reviews, and users.

### ⚙️ Backend & Server-Side Features
- RESTful routing using Express.js.
- MongoDB integration using Mongoose.
- Server-side data validation using Joi (`validateListing`, `validateReview`).
- Session management using Express Session and `res.locals.currUser`.
- Flash messages for success, error, and auth notifications.
- Cookie-based session handling.
- Centralized middleware (`middleware.js`) for authentication, authorization, and validation.
- Method override to support PUT and DELETE requests.
- Custom error handling (`ExpressError` and `wrapAsync`).

### 🎨 User Interface
- Server-side rendering using EJS.
- Reusable layouts and partials using EJS-Mate.
- Auth-aware navigation bar (displays Sign up / Log in or Log out based on login state).
- Conditional UI controls for listing Edit/Delete and review creation/deletion.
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
| Passport | Authentication middleware |
| Passport-Local | Username/password authentication strategy |
| Passport-Local-Mongoose | Mongoose plugin for user hashing & salting |
| Method-Override | PUT and DELETE request handling |

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/
│   └── listings.js
│
├── init/
│   ├── data.js
│   └── index.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── views/
│   ├── includes/
│   │   ├── flash.ejs
│   │   ├── footer.ejs
│   │   └── navbar.ejs
│   ├── layouts/
│   │   └── boilerplate.ejs
│   ├── listings/
│   │   ├── edit.ejs
│   │   ├── error.ejs
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   └── show.ejs
│   └── users/
│       ├── login.ejs
│       └── signup.ejs
│
├── app.js
├── middleware.js
├── schema.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/niveshbhingare/Wanderlust.git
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

### Listings & Reviews
| HTTP Method | Route | Access | Description |
|---|---|---|---|
| GET | `/listings` | Public | Display all listings |
| GET | `/listings/new` | Authenticated | Display create-listing form |
| POST | `/listings` | Authenticated | Create a new listing |
| GET | `/listings/:id` | Public | Display listing details, owner, and reviews |
| GET | `/listings/:id/edit` | Owner only | Display edit-listing form |
| PUT | `/listings/:id` | Owner only | Update a listing |
| DELETE | `/listings/:id` | Owner only | Delete a listing |
| POST | `/listings/:id/reviews` | Authenticated | Add a review |
| DELETE | `/listings/:id/reviews/:reviewId` | Review author only | Delete a review |

### User Authentication
| HTTP Method | Route | Description |
|---|---|---|
| GET | `/signup` | Display user sign-up form |
| POST | `/signup` | Register a new user and log in automatically |
| GET | `/login` | Display user login form |
| POST | `/login` | Authenticate user and redirect to original or listings URL |
| GET | `/logout` | Log out the current user |

## 🧠 Key Concepts

- MVC architecture and modular Express routers.
- RESTful routing and CRUD operations.
- MongoDB and Mongoose schema relationships (`Listing` -> `Review`, `Listing` -> `User` owner, `Review` -> `User` author).
- Authentication & authorization with Passport (`passport-local`, `passport-local-mongoose`).
- Server-side validation using Joi.
- Express middleware (`isLoggedin`, `saveRedirectUrl`, `isOwner`, `isReviewAuthor`) and custom error handling.
- Cookies, session management, and flash messages.
- Dynamic server-side rendering using EJS and reusable layouts/partials.

## 🔮 Future Improvements

- Complete refactoring of route handlers into dedicated `controllers/`.
- Improve session security and environment-based configuration (`.env`).
- Add image upload functionality (e.g., Multer & cloud storage).
- Implement search, filtering, and sorting.
- Add automated testing.
- Deploy the application online.

## ⚠️ Development Notes

- MongoDB currently runs locally.
- The database URL and session secret are currently configured in `app.js`.
- The seed script (`init/index.js`) assigns a sample `owner` ID to seeded listings.
- The application is currently intended for local development and learning purposes.

---

**Built with ❤️ using the MERN ecosystem and server-side rendering technologies.**