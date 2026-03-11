# Node DevOps Project

## Overview
This project demonstrates how to containerize a Node.js application using Docker and Docker Compose.  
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
├── README.md

## Environment Variables

The application uses environment variables stored in a `.env` file.

Example:

PORT=8090  
MONGO_URL=mongodb://mongo:27017/devopsdb  
REDIS_HOST=redis  
REDIS_PORT=6379

## Running the Application

Clone the repository:

git clone https://github.com/amal8089/node-devops-project.git

Go to project folder:

cd node-devops-project

Create environment file:

cp .env.example .env

Run the containers:

docker-compose up --build

Application will be available at:

http://http://3.110.164.102/:8090

Health endpoint:

http://http://3.110.164.102/:8090/health

## Stopping the Application

docker-compose down

## Data Persistence

MongoDB data is stored in Docker volumes to ensure persistence even if containers restart.

