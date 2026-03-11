# Node DevOps Project

## Overview
This project demonstrates containerizing a Node.js application using Docker and Docker Compose.  
The application connects to MongoDB for database storage and Redis for caching.

## Technologies Used
- Node.js
- Docker
- Docker Compose
- MongoDB
- Redis

## Project Structure

node-devops-project
│
├── app.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md

## Setup Instructions

Clone repository:

git clone https://github.com/yourusername/node-devops-project.git

Go to project folder:

cd node-devops-project

Create environment file:

cp .env.example .env

Run containers:

docker-compose up --build

Application will run at:

http://localhost:8090

Health endpoint:

http://localhost:8090/health

## Stopping the application

docker-compose down
