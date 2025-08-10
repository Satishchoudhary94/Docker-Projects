# Signup Form (Express + MongoDB + Docker)

A containerized Node.js signup form application with reset functionality, featuring front-end and backend validation, secure password hashing with bcrypt, and MongoDB integration using Docker.

## 🚀 Features

- User signup form with validation
- Password hashing with bcrypt
- MongoDB database integration
- Docker containerization
- Mongo Express web interface
- Reset form functionality
- Client-side and server-side validation

## 🛠️ Tech Stack

- **Backend**: Express.js (Node.js)
- **Database**: MongoDB with Mongoose ODM
- **Security**: bcrypt for password hashing
- **Validation**: express-validator
- **Containerization**: Docker & Docker Compose
- **Database Admin**: Mongo Express

## 📋 Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ (for local development)
- Git

## 🚀 Quick Start with Docker

1. **Clone the repository**:
```bash
git clone <repository-url>
cd Docker-Projects
```

2. **Start the application with Docker Compose**:
```bash
docker-compose up -d
```

3. **Access the applications**:
   - **Main App**: http://localhost:3000
   - **Mongo Express**: http://localhost:8081
   - **MongoDB**: localhost:27017

## 🔧 Local Development Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
# Create .env file with the following variables:
PORT=3000
MONGO_URI=mongodb://admin:pass123@localhost:27017/mydb?authSource=admin
BCRYPT_SALT_ROUNDS=10
```

3. **Start MongoDB (if not using Docker)**:
```bash
# Using Docker for MongoDB only
docker run -d \
  --name mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=pass123 \
  mongo
```

4. **Start the development server**:
```bash
npm run dev
```

## 🐳 Docker Configuration

### Services

- **node-app**: Main Express.js application (Port 3000)
- **mongo**: MongoDB database (Port 27017)
- **mongo-express**: Web-based MongoDB admin interface (Port 8081)

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Application port | 3000 |
| `MONGO_URI` | MongoDB connection string | mongodb://admin:pass123@mongo:27017/mydb?authSource=admin |
| `BCRYPT_SALT_ROUNDS` | Bcrypt salt rounds | 10 |

## 📡 API Endpoints

### POST /api/signup
Creates a new user account.

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response**:
- **Success (201)**: User created successfully
- **Error (400)**: Validation errors or user already exists

## 📁 Project Structure

```
├── controllers/
│   └── authController.js    # Authentication logic
├── models/
│   └── User.js             # User model schema
├── public/
│   ├── index.html          # Main HTML page
│   ├── css/
│   │   └── styles.css      # Styling
│   └── js/
│       └── signup.js       # Client-side JavaScript
├── routes/
│   └── authRoutes.js       # API routes
├── docker-compose.yml      # Docker Compose configuration
├── Dockerfile             # Docker image definition
├── package.json           # Node.js dependencies
├── server.js              # Main application file
└── .env                   # Environment variables
```

## 🔒 Security Features

- **Password Hashing**: Passwords are hashed using bcrypt before storage
- **Input Validation**: Both client-side and server-side validation
- **Environment Variables**: Sensitive data stored in environment variables
- **No Plain Text Passwords**: Only password hashes are stored in the database

## 🚀 Deployment

### Using Docker Compose (Recommended)
```bash
docker-compose up -d --build
```

### Manual Docker Build
```bash
# Build the image
docker build -t signup-app .

# Run with external MongoDB
docker run -d \
  --name signup-app \
  -p 3000:3000 \
  --env-file .env \
  signup-app
```

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Start production server
npm start

# Build Docker image
docker build -t signup-app .

# Start all services
docker-compose up

# Stop all services
docker-compose down

# View logs
docker-compose logs -f node-app
```

## 📝 Notes

- The application uses ES6 modules (`"type": "module"` in package.json)
- Client-side validation provides immediate feedback to users
- Server-side validation ensures data integrity and security
- Passwords are never stored in plain text
- MongoDB runs with authentication enabled (admin/pass123)
- Mongo Express provides a web interface for database management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
