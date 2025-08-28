# Scaffolding

## API v1

- controller / service / repository
- Migrate to hexagonal architecture for Separation of concerns

## Database

- Implement the DB connection with Prisma or TypeORM
- I propose Postgres for consistency of the data

## Jobs & Queue

- jobs BULLMQ to send massive email about notification of the created task or reminder of deadlines
- Connect jobs in Redis to avoid degradation of performance of database

## Security

- Implement middleware with JWT

## Docker & Deployment

- Implement the Docker file with docker ignore to avoid including node_modules, make it light, and use node alpine to get a light image if we want to deploy in a containerization environment like Kubernetes

## Routing & Modularity

- Modularize the routes
- I applied vertical slicing of the application by business domains to make it independent with the possibility to create microservices or new services with that

## Realtime & Documentation

- Implement notification in realtime to the user with Socket.IO
- Implement Swagger to have documented the API

## Validation

- Implement DTOs to validate inputs

## API Gateway

- Configure API Gateway

## Cloud & Scalability

- It could work in EC2 but I think that it could easily be modularized in lambdas for each responsibility like create, read, update, and delete because it is easier to maintain and scale.
- In terms of DB, we use RDS
- In terms of security of password, we could use Secret Manager

## Infrastructure as Code

- All this deployment could be made by IAC with Terraform and saved in a repository.

## Business Analysis

- Validate with the business analyst some questions about the use case to improve the system design like user location, amount of users, frequency of access of these users.

## Backup & Recovery

- Implement backup and recovery strategy (Ex. AWS Backup or EBS snapshot)