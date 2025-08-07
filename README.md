# Quiz Builder

Modern full-stack application for creating and managing interactive quizzes. Built with NestJS backend and Next.js frontend.

## Features

- **Interactive Quiz Creation** - Build quizzes with multiple question types
- **Question Types Support** - Boolean (True/False), Input (Text), and Checkbox (Multiple Choice)
- **Real-time Validation** - Form validation with clear error handling
- **Responsive Design** - Optimized for all devices
- **Modern Stack** - Latest technologies and best practices
- **PostgreSQL Database** - Reliable data storage with Prisma ORM
- **RESTful API** - Clean and documented API endpoints

## Tech Stack

### Backend
- **NestJS** - TypeScript framework for scalable server-side applications
- **PostgreSQL** - Robust relational database
- **Prisma** - Type-safe database ORM
- **Class Validator** - Runtime validation for DTOs

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React features and optimizations
- **TypeScript** - Full type safety across the application
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Efficient form handling
- **Zod** - Runtime type validation
- **Axios** - HTTP client for API communication

## Project Structure

```
quiz-builder/
├── backend/                 # NestJS API server
│   ├── src/
│   │   ├── prisma/         # Database service
│   │   ├── quiz/           # Quiz module (controller, service, DTOs)
│   │   ├── app.module.ts   # Root module
│   │   └── main.ts         # Application entry point
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   ├── seed.ts         # Database seeding
│   │   └── migrations/     # Database migrations
│   └── package.json
├── frontend/               # Next.js web application
│   ├── app/
│   │   ├── components/     # Reusable UI components
│   │   ├── services/       # API communication
│   │   ├── types/          # TypeScript definitions
│   │   ├── create/         # Quiz creation page
│   │   ├── quizzes/        # Quiz management pages
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   └── package.json
└── README.md              # This file
```

## Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### 1. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma client and run migrations
npm run prisma:generate
npm run prisma:migrate

# Seed database with sample data
npm run db:seed

# Start development server
npm run start:dev
```
Backend runs on http://localhost:3001

### 2. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
# Configure NEXT_PUBLIC_API_URL=http://localhost:3001

# Start development server
npm run dev
```
Frontend runs on http://localhost:3000

## API Documentation

### Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/quizzes` | Get all quizzes | - |
| GET | `/quizzes/:id` | Get quiz by ID | - |
| POST | `/quizzes` | Create new quiz | Quiz object |
| DELETE | `/quizzes/:id` | Delete quiz | - |

### Question Types

#### BOOLEAN
True/False questions with radio button selection.
```json
{
  "text": "Is TypeScript awesome?",
  "type": "BOOLEAN", 
  "answer": true
}
```

#### INPUT
Text-based questions requiring written answers.
```json
{
  "text": "What is your favorite framework?",
  "type": "INPUT",
  "answer": "NestJS"
}
```

#### CHECKBOX
Multiple choice questions with one or more correct answers.
```json
{
  "text": "Select all JavaScript features:",
  "type": "CHECKBOX",
  "options": ["Closures", "Promises", "Classes"],
  "answer": ["Closures", "Promises", "Classes"]
}
```

### Example Quiz Creation
```json
{
  "title": "Sample Quiz",
  "description": "A test quiz", 
  "questions": [
    {
      "text": "Is TypeScript awesome?",
      "type": "BOOLEAN",
      "answer": true
    },
    {
      "text": "What is your favorite framework?",
      "type": "INPUT", 
      "answer": "NestJS"
    },
    {
      "text": "Select all JavaScript features:",
      "type": "CHECKBOX",
      "options": ["Closures", "Promises", "Classes"],
      "answer": ["Closures", "Promises", "Classes"]
    }
  ]
}
```

## Development

### Backend Scripts
- `npm run start:dev` - Start development server with auto-reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run prisma:studio` - Open Prisma database browser
- `npm run prisma:reset` - Reset database and re-run migrations
- `npm run db:seed` - Seed database with sample data

### Frontend Scripts
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint checks

## Production Deployment

### Backend
```bash
npm run build
npm run start:prod
```

### Frontend
```bash
npm run build
npm start
```

