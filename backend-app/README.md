<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

  <p align="center">Quality Control Task Management System</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
  <a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
</p>

## Description

A comprehensive Quality Control (QC) Task Management System built with [NestJS](https://nestjs.com/) framework. This backend API enables organizations to manage quality control tasks, assign them to team members, track progress through detailed checklists, and monitor completion status. The system follows a modular architecture with clear separation of concerns between users, QC tasks, and checklist items.

## Features

- **User Management**: Create and manage users who can be assigned to QC tasks
- **QC Task Management**: Create, view, and assign quality control tasks
- **Checklist System**: Detailed checklist items for each task with approval/rejection workflow
- **Status Tracking**: Track task and checklist item statuses (Pending, Assigned, Completed, Approved, Rejected)
- **Report Generation**: Generate reports for individual tasks
- **RESTful API**: Clean, well-documented API endpoints
- **Data Validation**: Comprehensive input validation using class-validator
- **Database Integration**: PostgreSQL database with Prisma ORM

## Technology Stack

- **Backend Framework**: NestJS (v11.x)
- **Programming Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: class-validator and class-transformer
- **File Upload**: Multer for handling file uploads
- **HTTP Client**: Axios
- **Testing**: Jest for unit and e2e testing

## Database Schema

The system utilizes three main models:

### User Model
- `id`: Unique identifier (UUID)
- `name`: User's full name
- `email`: User's email address (unique)
- `createdAt`: Creation timestamp
- `tasks`: Associated QC tasks (one-to-many relationship)

### QC Task Model
- `id`: Unique identifier (UUID)
- `title`: Task title
- `description`: Task description (optional)
- `status`: Task status (PENDING, ASSIGNED, COMPLETED)
- `assignedToId`: Reference to assigned user (optional)
- `createdAt`: Creation timestamp
- `checklistItems`: Associated checklist items (one-to-many relationship)

### QC Checklist Item Model
- `id`: Unique identifier (UUID)
- `checkName`: Name of the checklist item
- `status`: Item status (PENDING, APPROVED, REJECTED)
- `comment`: Additional comments (optional)
- `imageUrl`: URL for uploaded images (optional)
- `taskId`: Reference to parent task

## API Endpoints

### Users
- `GET /users` - Retrieve all users
- `POST /users` - Create a new user

### QC Tasks
- `GET /qc-task` - Retrieve all QC tasks
- `GET /qc-task/:id` - Retrieve a specific QC task
- `GET /qc-task/:id/report` - Get report for a specific task
- `POST /qc-task` - Create a new QC task
- `PATCH /qc-task/:id/assign` - Assign a task to a user

### QC Checklist Items
- `POST /qc-checklist` - Create a new checklist item
- `PATCH /qc-checklist/:id/approve` - Approve a checklist item
- `PATCH /qc-checklist/:id/reject` - Reject a checklist item

## Project Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL database

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with your database connection details:
```
DATABASE_URL="postgresql://username:password@localhost:5432/qc_task_db"
PORT=3000
```

4. Run database migrations:
```bash
npx prisma migrate dev
```

5. Generate Prisma client:
```bash
npx prisma generate
```

## Running the Application

```bash
# Development mode
npm run start:dev

# Production build
npm run build
npm run start:prod

# Watch mode
npm run start:watch
```

The application will be accessible at `http://localhost:3000` (or the port specified in your environment variables).

## Running Tests

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode for tests
npm run test:watch
```

## Environment Variables

- `PORT`: Port number for the application (defaults to 3000)
- `DATABASE_URL`: Connection string for the PostgreSQL database

## Deployment

For production deployment:

1. Build the application:
```bash
npm run build
```

2. Set production environment variables

3. Run the production build:
```bash
npm run start:prod
```

## Architecture Overview

The application follows NestJS best practices with a modular structure:

- `app.module.ts`: Main application module
- `users/`: User management module
- `qc-task/`: QC task management module
- `qc-checklist/`: QC checklist management module
- `prisma/`: Database access layer using Prisma ORM
- `dto/`: Data Transfer Objects for input validation

Each module contains:
- Controllers: Handle HTTP requests and responses
- Services: Business logic implementation
- DTOs: Input validation schemas
- Modules: Dependency injection configuration

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For support, please open an issue in the repository or contact the development team.

## License

This project is licensed under the MIT License.
