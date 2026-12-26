# Assignment 2 - Contacts API

## Student Information
- Name: Assiya Yesmagambet
- Group: SE-2531
- Last digit of student ID: 8
- Variant: 8
- Resource: Contacts

## Project Description

REST API for managing contacts using Node.js and Express 5.
The application supports CRUD operations, filtering,
validation, and error handling.

## Installation

```bash
npm install
```

## Run the Application

```bash
npm start
```

Development mode:

```bash
npm run dev
```

Server: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/contacts | Get all contacts |
| GET | /api/contacts/:id | Get contact by ID |
| POST | /api/contacts | Create contact |
| PUT | /api/contacts/:id | Replace contact |
| PATCH | /api/contacts/:id | Update contact |
| DELETE | /api/contacts/:id | Delete contact |
| GET | /api/contacts?group=friends | Filter contacts |

## Architecture

The project uses MVC architecture.
Models handle data storage and business logic.
Controllers process requests and return responses.
Routes connect HTTP methods to controllers.
Middleware handles validation, logging, request IDs,
and errors.

## Express Improvements

Compared to Assignment 1, Express replaces:

- Manual HTTP routing with Express Router.
- Manual JSON parsing with express.json().
- Manual response formatting with res.json().
- Manual status handling with res.status().
- Repeated request processing with middleware.

## Data Storage

Contacts are stored in data/contacts.json.
Changes are saved to the JSON file.

## Error Handling

- 400 - Invalid JSON or validation error.
- 404 - Contact or route not found.
- 405 - Method not allowed.
- 500 - Internal server error.

## Postman Testing

Import postman/assignment2.postman_collection.json.

The collection contains 13 requests for testing the API.

Run Create Contact before Delete Contact to generate
the contact ID automatically.

## AI Usage

ChatGPT was used to assist with code generation,
project architecture, debugging, documentation,
and step-by-step instructions.
API requests were tested manually using Postman.