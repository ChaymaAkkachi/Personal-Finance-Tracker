# Personal Finance Tracker

A MERN web application to manage personal income, expenses and monthly budgets.

## Deployment

- **Application (Vercel):** https://personal-finance-tracker-six-snowy.vercel.app/transactions
- **API (Render):** https://personal-finance-tracker-6n9q.onrender.com
- **Database:** MongoDB Atlas

You need to register or log in to see your transactions. The API runs on a free plan, so the first request can take about a minute.

## Features

- Register and log in (JWT, passwords hashed with bcryptjs)
- Add, edit and delete transactions, categories, tags and budgets
- Dashboard with income, expenses and balance
- Monthly reports
- Admin page to manage users
- Light and dark mode

## Technologies

- **Front end:** React, Vite, React Router, Redux Toolkit, Context, Axios
- **Back end:** Node.js, Express, Mongoose, JWT, bcryptjs
- **Database:** MongoDB

## What to install

1. [Node.js](https://nodejs.org/) (LTS version, npm is included)
2. [Git](https://git-scm.com/)
3. [MongoDB Community Server](https://www.mongodb.com/try/download/community), or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## Run the project on your computer

### 1. Get the code

```bash
git clone https://github.com/ChaymaAkkachi/Personal-Finance-Tracker.git
cd Personal-Finance-Tracker
```

### 2. Start the back end

```bash
cd backend
npm install
```

Create a file named `.env` inside `backend/`:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=write_a_long_random_text_here
```

Then start the server:

```bash
npm run dev
```

The API runs on http://localhost:5000

### 3. Start the front end

Open a second terminal in the project folder:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

### 4. Create an admin (optional)

Register normally. Then, in MongoDB Compass or Atlas, open the `users` collection, change your `role` from `user` to `admin`, and log in again.

## Project structure

```
backend/
  src/
    config/        database connection
    models/        User, Category, Tag, Transaction, Budget
    controllers/   application logic
    routes/        API routes
    middlewares/   protect and adminOnly
    server.js
frontend/
  src/
    components/    reusable components
    pages/         screens
    layouts/       common page layout
    redux/         logged-in user and token
    context/       theme
    services/      Axios client
```

## Database models

| Model | Main fields | Relations |
|---|---|---|
| User | name, email, password, role | |
| Category | name, type | belongs to a User |
| Tag | name | belongs to a User |
| Transaction | title, amount, type, date, description | User, Category, many Tags |
| Budget | amount, month, year | User, Category |

`Transaction` and `Tag` form the many-to-many relation.

## API routes

All routes except register and login need the header `Authorization: Bearer <token>`.

| Route | Actions |
|---|---|
| `/api/users/register`, `/api/users/login` | POST |
| `/api/users/profile` | GET |
| `/api/users` | GET (admin) |
| `/api/users/:id/role` | PUT (admin) |
| `/api/users/:id` | DELETE (admin) |
| `/api/categories`, `/api/tags`, `/api/budgets` | GET, POST |
| `/api/categories/:id`, `/api/tags/:id`, `/api/budgets/:id` | PUT, DELETE |
| `/api/transactions` | GET, POST (`?month=12&year=2026` for one month) |
| `/api/transactions/:id` | GET, PUT, DELETE |

## Online environment variables

| Where | Variable | Value |
|---|---|---|
| Render | `MONGODB_URI` | Atlas connection string |
| Render | `JWT_SECRET` | long random text |
| Render | `CORS_ORIGINS` | allowed front-end addresses, separated by commas |
| Vercel | `VITE_API_URL` | Render address followed by `/api` |