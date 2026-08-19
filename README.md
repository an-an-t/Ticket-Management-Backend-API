# 🎫 Support Ticket Management API

A backend REST API for managing users, authentication, support tickets, and comments.

The project is organized using a modular architecture where each feature has its own controller, service, query, and router layers. The project also includes authentication/authorization middleware, validation, rate limiting, centralized error handling, environment configuration, and database connectivity.

## 🚀 Features

- 🔐 User authentication and authorization
- 👤 User management
- 🎫 Support ticket management
- 💬 Ticket comments management
- 🛡️ Authentication verification middleware
- 👮 Role-based authorization middleware
- ✅ Request validation
- 🚦 Rate limiting
- ⚠️ Centralized/global error handling
- 🗄️ Database connection
- 🔧 Environment-based configuration
- 📦 Modular and maintainable project structure
- 🔄 Nodemon-based development workflow

## 🛠️ Tech Stack

- **Node.js**
- **JavaScript (ES Modules)**
- **REST API architecture**
- **Database integration**
- **dotenv / environment variables**
- **Nodemon**
- **Middleware-based request processing**

## 📁 Project Structure

```text
Support Ticket Management/
│
├── src/
│   ├── config/
│   │   └── env.js
│   │
│   ├── db/
│   │   └── db.js
│   │
│   ├── middleWare/
│   │   ├── auth.role.midd.js
│   │   ├── auth.vrfy.js
│   │   ├── global.error.js
│   │   ├── rateLimit.js
│   │   └── validation.js
│   │
│   ├── module/
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   ├── query.js
│   │   │   └── router.js
│   │   │
│   │   ├── comments/
│   │   │   ├── controller.js
│   │   │   ├── query.js
│   │   │   ├── router.js
│   │   │   └── service.js
│   │   │
│   │   ├── ticket/
│   │   │   ├── controller.js
│   │   │   ├── query.js
│   │   │   ├── router.js
│   │   │   └── service.js
│   │   │
│   │   └── user/
│   │       ├── query.js
│   │       ├── router.js
│   │       ├── user.controller.js
│   │       └── user.service.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   └── apiResponse.js
│   │
│   └── app.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## 🏗️ Architecture

The application follows a layered modular architecture:

```text
Client
   │
   ▼
Router
   │
   ▼
Middleware
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Query / Database
   │
   ▼
Database
```

### Router

Routes receive incoming API requests and connect them to the appropriate controller.

### Middleware

Middleware handles cross-cutting responsibilities such as:

- Authentication verification
- Role-based authorization
- Validation
- Rate limiting
- Global error handling

### Controller

Controllers handle the HTTP request/response layer and call the required service functions.

### Service

The service layer contains the application's business logic.

### Query

Query files keep database-related operations separated from business logic.

## 🔐 Authentication & Authorization

The project contains separate middleware for authentication verification and role-based authorization.

Typical request flow:

```text
Request
  ↓
Authentication Verification
  ↓
Role Verification
  ↓
Validation
  ↓
Controller
  ↓
Service
  ↓
Database
```

This separation makes protected routes easier to maintain and secure.

## 👤 User Module

The user module is responsible for user-related operations.

The visible implementation includes operations such as:

- Updating user information
- Updating user password
- Deleting a user
- Fetching users
- Handling user-related database operations

User business logic is handled through the service layer and exposed through controllers/routes.

## 🔑 Auth Module

The authentication module handles authentication-related functionality.

```text
src/module/auth/
├── auth.controller.js
├── auth.service.js
├── query.js
└── router.js
```

Authentication requests can be processed through the router → controller → service → database flow.

## 🎫 Ticket Module

The ticket module manages support-ticket functionality.

```text
src/module/ticket/
├── controller.js
├── query.js
├── router.js
└── service.js
```

Keeping ticket logic inside its own module makes the project easier to extend as new ticket features are added.

## 💬 Comments Module

The comments module manages comments related to the support-ticket system.

```text
src/module/comments/
├── controller.js
├── query.js
├── router.js
└── service.js
```

## ⚠️ Error Handling

The project contains a centralized error-handling middleware:

```text
src/middleWare/global.error.js
```

It also contains a reusable API error utility:

```text
src/utils/ApiError.js
```

This allows errors to be handled consistently instead of writing separate error-handling logic for every route.

## 📡 API Response Handling

A reusable response utility is present at:

```text
src/utils/apiResponse.js
```

The controllers can therefore return a consistent response format across the API.

## 🗄️ Database

Database connection logic is separated into:

```text
src/db/db.js
```

Environment configuration is handled through:

```text
src/config/env.js
```

Sensitive configuration values should be stored in `.env` and should never be committed to GitHub.

## 🔧 Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=2002

# Add your database configuration here
# DB_HOST=
# DB_USER=
# DB_PASSWORD=
# DB_NAME=

# Add authentication/security secrets here
# JWT_SECRET=
```

> Use the variable names expected by your existing `env.js` and database configuration. Do not commit real secrets to the repository.

## ▶️ Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd "Support Ticket Management"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create `.env` using the variables required by the project.

### 4. Start the server

```bash
node server.js
```

For development with Nodemon:

```bash
npx nodemon server.js
```

The project shown in the video starts the server on:

```text
Port: 2002
```

## 🧪 Development

During development, Nodemon can automatically restart the Node.js server whenever source files are changed.

```bash
npx nodemon server.js
```

A successful startup should show messages indicating that the server is running and the database connection has been established.

## 🔒 Security

Important security practices for this project:

- Keep `.env` out of Git.
- Never expose database passwords or authentication secrets.
- Use authentication middleware for protected routes.
- Use role-based middleware where permissions are required.
- Keep request validation enabled.
- Use rate limiting to reduce abusive requests.
- Return safe error messages to clients.

## 📌 Main Modules

| Module | Responsibility |
|---|---|
| `auth` | Authentication |
| `user` | User management |
| `ticket` | Support ticket management |
| `comments` | Ticket comments |
| `middleWare` | Authentication, authorization, validation, rate limiting and errors |
| `db` | Database connection |
| `config` | Environment/configuration management |
| `utils` | Reusable API error/response helpers |

## 🔄 Request Lifecycle

Example:

```text
Client Request
      │
      ▼
    Router
      │
      ▼
 Authentication Middleware
      │
      ▼
 Role / Validation Middleware
      │
      ▼
   Controller
      │
      ▼
    Service
      │
      ▼
     Query
      │
      ▼
   Database
      │
      ▼
   Response
```

## 📈 Future Improvements

Possible improvements for the project:

- Add API documentation with Swagger/OpenAPI
- Add automated unit and integration tests
- Add request/response examples for every endpoint
- Add pagination and filtering for tickets
- Add ticket status and priority management
- Add logging and monitoring
- Add Docker support
- Add CI/CD using GitHub Actions
- Add production deployment configuration

## 👨‍💻 Author

**Support Ticket Management API**

Built as a modular Node.js backend project focused on authentication, user management, support tickets, comments, middleware, and database operations.

---

⭐ If you find this project useful, consider giving the repository a star.
