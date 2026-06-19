# AI Prompt Log

## Prompt 1 — Add Frontend Routes

**Tool Used:** Codex Agent

### Prompt

I am building a task manager app frontend where you can view your current tasks and add a new task. Go through the "week1-frontend-app" folder and add the following routes:

```txt
/              Home
/tasks         Task List
/tasks/new     Add Task
/about         About
```

For now, the pages can have simple placeholder content.

### AI Response Summary

Codex Agent inspected the existing `week1-frontend-app` project structure and added client-side routing for the Task Manager frontend. It created route/page components for Home, Task List, Add Task, and About, and connected them through React Router.

### My Review

I reviewed the generated routing setup and verified that the routes matched the required Week 1 frontend routing structure. The placeholder pages were acceptable for the current stage because the main goal was to establish the app navigation and page structure before implementing full task functionality.

### Changes Accepted

* Added route for `/` as the Home page.
* Added route for `/tasks` as the Task List page.
* Added route for `/tasks/new` as the Add Task page.
* Added route for `/about` as the About page.
* Used placeholder content for each page.
* Kept the implementation limited to frontend routing only.

### Changes Rejected or Modified

No backend logic was added because Week 1 only requires frontend fundamentals. Any task persistence, API integration, or backend CRUD functionality will be handled later.

### Final Result

The Task Manager frontend now has the required basic route structure:

* Home page
* Task List page
* Add Task page
* About page

## Prompt 2 — Build Basic Task Manager Functionality

**Tool Used:** Codex Agent

### Prompt

I am building a task manager app frontend where you can view your current tasks and add a new task. Go through the "week1-frontend-app" folder and add the basic task manager functionality.

The app should show the current tasks on the Task List page and have a form on the Add Task page to create a new task. Add simple client-side validation for the form. Store the tasks in React state for now. Do not add backend logic yet.

### AI Response Summary

Codex Agent inspected the existing frontend project and added the basic task manager functionality. It created a task type, reusable task components, a task list page, and an add-task form with validation. The task data is currently managed using React state.

### My Review

I reviewed the generated code and confirmed that it stays within the Week 1 frontend scope. The implementation focuses only on frontend functionality and does not add backend, database, authentication, or API logic.

### Changes Accepted

* Added a task data type.
* Added reusable `TaskCard` and `TaskForm` components.
* Updated the Task List page to display current tasks.
* Updated the Add Task page to add new tasks.
* Added client-side validation for the task form.
* Stored task data using React state.
* Added mark complete and delete functionality for tasks.

### Changes Rejected or Modified

No backend or persistent storage was added because the current task is only for Week 1 frontend fundamentals. API and backend CRUD functionality will be handled later.

### Final Result

The Task Manager frontend can now display current tasks, add a new task through a validated form, mark tasks complete or incomplete, and delete tasks. This completes the basic task manager functionality for the Week 1 frontend task.

## Prompt 3 — Add Mock API Communication

**Tool Used:** Codex Agent

### Prompt

I am building a task manager app frontend where you can view your current tasks and add a new task. Go through the "week1-frontend-app" folder and add mock API communication for the tasks.

The app should load tasks through an async API file instead of directly using hardcoded state. Add loading, error, success, and empty states. Keep it frontend-only for now and do not add any backend logic.

### AI Response Summary

Codex Agent added a mock task API layer with async functions for loading, creating, updating, and deleting tasks. It updated the app so task operations go through the mock API instead of being handled directly inside the UI.

### My Review

I reviewed the changes and confirmed that the implementation stays within the Week 1 frontend scope. The mock API simulates backend communication while keeping the app frontend-only until the backend phase.

### Changes Accepted

* Added a mock task API file.
* Loaded tasks asynchronously through the API layer.
* Added loading state while tasks are being fetched.
* Added error handling for failed task operations.
* Added success messages after task actions.
* Updated add, complete, and delete actions to use async API functions.

### Changes Rejected or Modified

No real backend, database, authentication, or persistent storage was added because these are not part of the current Week 1 task.

### Final Result

The Task Manager frontend now simulates API communication for task loading, creation, updates, and deletion. It also handles loading, error, success, and empty states.

## Prompt 4 — Configure ESLint and Prettier

**Tool Used:** Codex Agent

### Prompt

I am building a task manager app frontend for my Week 1 task. Go through the "week1-frontend-app" folder and configure ESLint and Prettier properly.

Make sure the project has formatting rules, a format command, and a lint command. Run the formatter and help fix any lint issues so the project has a clean lint pass.

### AI Response Summary

Codex Agent reviewed the existing project setup and helped configure Prettier alongside the existing ESLint setup. It added formatting configuration and ensured the project could be formatted and linted consistently.

### My Review

I reviewed the configuration and confirmed that it only affects code quality and formatting. No application logic was changed unnecessarily.

### Changes Accepted

* Added Prettier configuration.
* Added Prettier ignore rules.
* Added or verified the format script in `package.json`.
* Ran formatting on the project files.
* Ran lint checks and fixed issues where needed.

### Changes Rejected or Modified

No functional changes were added in this step because the purpose was only to configure formatting and linting.

### Final Result

The project now has ESLint and Prettier configured, and the codebase has a clean lint pass.


## Prompt 5 — Add Frontend Unit Tests

**Tool Used:** Codex Agent

### Prompt

I am building a task manager app frontend for my Week 1 task. Go through the "week1-frontend-app" folder and add frontend unit tests.

Add tests for the task card and task form components using Vitest and React Testing Library. The tests should check that task details render correctly, form validation works, and a valid task can be submitted.

### AI Response Summary

Codex Agent added the testing setup for Vitest and React Testing Library. It created unit tests for the task card and task form components and added a test script to the project.

### My Review

I reviewed the generated tests and confirmed that they cover important frontend behavior instead of only checking if components render. The tests validate task display, button actions, form validation, and valid form submission.

### Changes Accepted

* Installed Vitest and React Testing Library dependencies.
* Added test setup configuration.
* Added unit tests for `TaskCard`.
* Added unit tests for `TaskForm`.
* Added tests for validation errors.
* Added a test for successful task submission.

### Changes Rejected or Modified

No backend or API integration tests were added because Week 1 only requires frontend unit tests. Backend and integration testing will be handled in later weeks.

### Final Result

The project now has frontend unit tests using Vitest and React Testing Library. The tests cover task rendering, form validation, button actions, and valid task submission.

## Prompt 6 — Set Up Backend Server

**Tool Used:** Codex Agent

### Prompt

I am starting Week 2 of my task manager app. Go through the backend folder and set up a basic Express TypeScript backend.

Create a simple backend server with a health route so I can confirm the backend is running. Keep it clean and minimal for now. Do not add database, authentication, or CRUD logic yet.

### AI Response Summary

Codex Agent helped scaffold the backend project using Express and TypeScript. It added a basic server setup, Express app configuration, CORS support, JSON parsing, and a `/health` route.

### My Review

I reviewed the setup and confirmed that the backend runs separately from the frontend. The implementation is minimal and only verifies that the backend server is working before adding database and CRUD functionality.

### Changes Accepted

- Initialized backend Node.js project.
- Added Express with TypeScript support.
- Added CORS configuration for the frontend.
- Added JSON request body parsing.
- Added `/health` route.
- Added a fallback 404 route.
- Added development, build, and start scripts.

### Changes Rejected or Modified

No database, ORM, authentication, or task CRUD routes were added yet because this step was only for backend scaffolding.

### Final Result

The backend server now runs successfully and exposes a `/health` endpoint that confirms the server is working.


## Prompt 7 — Set Up Prisma ORM and Database Models

**Tool Used:** Codex Agent

### Prompt

I am working on Week 2 of my task manager app backend. Go through the backend folder and set up Prisma with SQLite.

Add database models for User and Task, where one user can have many tasks. Create the migration and add seed data so I can verify the database is working. Keep it focused on ORM setup only and do not add CRUD routes yet.

### AI Response Summary

Codex Agent helped set up Prisma ORM with a SQLite database. It added the User and Task models, created a one-to-many relationship between users and tasks, added migration support, and created seed data for testing the database.

### My Review

I reviewed the Prisma schema and confirmed that it matches the Week 2 backend requirement of using an ORM and modeling at least one relationship. The setup remains focused on the database layer and does not add CRUD API routes yet.

### Changes Accepted

* Installed Prisma and Prisma Client.
* Configured SQLite as the database.
* Added User model.
* Added Task model.
* Added User to Task one-to-many relationship.
* Created initial database migration.
* Added Prisma client setup.
* Added seed data.
* Added database health check route.

### Changes Rejected or Modified

No task CRUD routes were added in this step because this task was only for ORM and database setup. CRUD endpoints will be implemented in the next backend step.

### Final Result

The backend now has Prisma ORM configured with a SQLite database, User and Task tables, a User to Task relationship, seed data, and a database health check endpoint.

## Prompt 8 — Add Task CRUD REST API

**Tool Used:** Codex Agent

**Date:** [Add date]

### Prompt

I am working on Week 2 of my task manager backend. Go through the backend folder and add CRUD REST API routes for tasks.

Add routes to create, read, update, and delete tasks using Prisma. Validate request bodies, return correct HTTP status codes, and keep the User to Task relationship working. Do not add authentication yet.

### AI Response Summary

Codex Agent added REST API routes for task management. It created endpoints for listing tasks, fetching a single task, creating a task, updating a task, and deleting a task. It also added request validation and connected the routes to the existing Prisma User and Task models.

### My Review

I reviewed the implementation and confirmed that it matches the Week 2 backend scope. The API uses Prisma for database operations, validates incoming data, handles missing resources, and returns appropriate HTTP status codes.

### Changes Accepted

* Added task routes under `/api/tasks`.
* Added `GET /api/tasks`.
* Added `GET /api/tasks/:id`.
* Added `POST /api/tasks`.
* Added `PUT /api/tasks/:id`.
* Added `DELETE /api/tasks/:id`.
* Added Zod validation for create and update requests.
* Added checks for invalid task IDs.
* Added checks for missing users and missing tasks.
* Added correct response codes such as 200, 201, 400, 404, and 500.

### Changes Rejected or Modified

Authentication and authorization were not added because they belong to Week 3. The API currently uses `userId` directly to preserve the User to Task relationship until authentication is implemented.

### Final Result

The backend now exposes a complete Task CRUD REST API using Express, Prisma, SQLite, and Zod validation.

## Prompt 9 — Configure Backend Linting and Formatting

**Tool Used:** Codex Agent

### Prompt

I am working on Week 2 of my task manager backend. Go through the backend folder and configure ESLint and Prettier for the Express TypeScript backend.

Add lint and format scripts, set up formatting rules, and make sure the backend has a clean lint pass. Do not change the API logic unless needed to fix linting issues.

### AI Response Summary

Codex Agent helped configure ESLint and Prettier for the backend project. It added linting and formatting configuration files, updated package scripts, and helped ensure the backend code followed consistent formatting and linting rules.

### My Review

I reviewed the changes and confirmed that they only affect code quality and formatting. The existing backend API behavior was not changed.

### Changes Accepted

* Added ESLint configuration for the TypeScript backend.
* Added Prettier configuration.
* Added Prettier ignore rules.
* Added lint and format scripts.
* Ran formatting on backend files.
* Ran linting and fixed issues where needed.
* Confirmed the backend still builds successfully.

### Changes Rejected or Modified

No new API routes, database models, authentication, or business logic were added in this step because the goal was only backend linting and formatting.

### Final Result

The backend now has ESLint and Prettier configured, and the codebase passes formatting, linting, and build checks.
