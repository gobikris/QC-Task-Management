# QC Task Management System

## Project Overview

This project is a Full Stack QC (Quality Check) Task Management System built using React, NestJS, Prisma, PostgreSQL and Supabase Storage.

The system allows users to create QC tasks, perform checklist-based quality verification, upload proof images, and generate QC reports with printable format support.

---

## Features

- QC Task Creation and Management  
- Checklist Based Quality Verification  
- Approve / Reject Workflow  
- Mandatory Comment and Image Upload  
- Supabase Cloud Storage Integration  
- Automatic Task Status Calculation  
- QC Report Generation  
- Printable QC Reports  
- Search and Status Filters  

---

## Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- ShadCN UI
- Axios

### Backend
- NestJS
- Prisma ORM
- PostgreSQL

### Cloud / Storage
- Supabase Storage

---

## Project Structure

QC/
 ├ front-end-app/   → React Application
 ├ backend-app/     → NestJS API + Prisma + PostgreSQL
 ├ Screens/         → UI Screenshots
 └ README.md

---

## Screenshots

![Screenshot 1](Screens/1.png)
![Screenshot 2](Screens/2.png)
![Screenshot 3](Screens/3.png)
![Screenshot 4](Screens/4.png)
![Screenshot 5](Screens/5.png)
![Screenshot 6](Screens/6.png)

---

## Setup Instructions

### Backend Setup

cd backend-app
npm install
npx prisma migrate dev
npm run start:dev

---

### Frontend Setup

cd front-end-app
npm install
npm run dev





