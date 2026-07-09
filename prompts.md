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

I am starting Week 2 of my task manager app. Go through the backend folder and set up a basic NestJS TypeScript backend.

Create a simple backend server with a health route so I can confirm the backend is running. Keep it clean and minimal for now. Do not add database, authentication, or CRUD logic yet.

### AI Response Summary

Codex Agent helped scaffold the backend project using NestJS and TypeScript. It added a basic NestJS server setup, root application module, controller structure, CORS support, and a `/health` route.

### My Review

I reviewed the setup and confirmed that the backend runs separately from the frontend. The implementation is minimal and only verifies that the backend server is working before adding database and CRUD functionality.

### Changes Accepted

* Initialized backend Node.js project.
* Added NestJS with TypeScript support.
* Added root application module.
* Added basic controller setup.
* Added CORS configuration for the frontend.
* Added `/health` route.
* Added fallback handling through the NestJS application structure.
* Added development, build, and start scripts.

### Changes Rejected or Modified

No database, ORM, authentication, or task CRUD routes were added yet because this step was only for backend scaffolding.

### Final Result

The backend server now runs successfully and exposes a `/health` endpoint that confirms the server is working.

## Prompt 7 — Set Up Prisma ORM and Database Models

**Tool Used:** Codex Agent

### Prompt

I am working on Week 2 of my task manager app backend. Go through the backend folder and set up Prisma with SQLite for the NestJS backend.

Add database models for User and Task, where one user can have many tasks. Create the migration and add seed data so I can verify the database is working. Keep it focused on ORM setup only and do not add CRUD routes yet.

### AI Response Summary

Codex Agent helped set up Prisma ORM with a SQLite database. It added the User and Task models, created a one-to-many relationship between users and tasks, added migration support, created seed data for testing the database, and connected Prisma to the NestJS backend through a Prisma service/module setup.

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
* Added Prisma service for NestJS dependency injection.
* Added Prisma module to expose the database service.
* Added seed data.
* Added database health check route.

### Changes Rejected or Modified

No task CRUD routes were added in this step because this task was only for ORM and database setup. CRUD endpoints will be implemented in the next backend step.

### Final Result

The backend now has Prisma ORM configured with a SQLite database, User and Task tables, a User to Task relationship, seed data, a Prisma service/module setup, and a database health check endpoint.

## Prompt 8 — Add Task CRUD REST API

**Tool Used:** Codex Agent

### Prompt

I am working on Week 2 of my task manager backend. Go through the backend folder and add CRUD REST API routes for tasks using NestJS.

Add routes to create, read, update, and delete tasks using Prisma. Use a NestJS controller and service structure, validate request bodies, return correct HTTP status codes, and keep the User to Task relationship working. Do not add authentication yet.

### AI Response Summary

Codex Agent added REST API routes for task management using NestJS. It created a Tasks module, controller, and service for listing tasks, fetching a single task, creating a task, updating a task, and deleting a task. It also added request validation and connected the service logic to the existing Prisma User and Task models.

### My Review

I reviewed the implementation and confirmed that it matches the Week 2 backend scope. The API uses NestJS routing, Prisma for database operations, validates incoming data, handles missing resources, and returns appropriate HTTP status codes.

### Changes Accepted

* Added task routes under `/api/tasks`.
* Added Tasks module.
* Added Tasks controller.
* Added Tasks service.
* Added `GET /api/tasks`.
* Added `GET /api/tasks/:id`.
* Added `POST /api/tasks`.
* Added `PUT /api/tasks/:id`.
* Added `DELETE /api/tasks/:id`.
* Added Zod validation for create and update requests.
* Added checks for invalid task IDs.
* Added checks for missing users and missing tasks.
* Added correct response codes such as 200, 201, 400, 404, and 500.
* Kept Prisma connected through the NestJS Prisma service.

### Changes Rejected or Modified

Authentication and authorization were not added because they belong to Week 3. The API currently uses `userId` directly to preserve the User to Task relationship until authentication is implemented.

### Final Result

The backend now exposes a complete Task CRUD REST API using NestJS, Prisma, SQLite, and Zod validation.

## Prompt 9 — Configure Backend Linting and Formatting

**Tool Used:** Codex Agent

### Prompt

I am working on Week 2 of my task manager backend. Go through the backend folder and configure ESLint and Prettier for the NestJS TypeScript backend.

Add lint and format scripts, set up formatting rules, and make sure the backend has a clean lint pass. Do not change the API logic unless needed to fix linting issues.

### AI Response Summary

Codex Agent helped configure ESLint and Prettier for the backend project. It added linting and formatting configuration files, updated package scripts, and helped ensure the NestJS backend code followed consistent formatting and linting rules.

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

## Prompt 10 — Add Backend API Tests

**Tool Used:** Codex Agent

### Prompt

I am working on Week 2 of my task manager backend. Go through the backend folder and add backend API tests for the NestJS task routes.

Use Vitest, Supertest, and NestJS testing utilities to test the health routes and the task CRUD API. Add tests for creating, reading, updating, and deleting tasks. Also test validation errors and missing task errors.

### AI Response Summary

Codex Agent added backend API tests using Vitest, Supertest, and NestJS testing utilities. The tests create a NestJS testing application, access the Prisma service through dependency injection, and cover server health, database health, task creation, task listing, fetching a single task, updating a task, deleting a task, validation errors, invalid task IDs, and missing task errors.

### My Review

I reviewed the tests and confirmed that they verify real backend behavior through the NestJS HTTP server instead of only testing isolated functions. The tests reset the database before each case and use Prisma to create controlled test data.

### Changes Accepted

* Added Vitest and Supertest.
* Added NestJS testing package.
* Added backend API test script.
* Added tests for `/health`.
* Added tests for `/health/db`.
* Added tests for `GET /api/tasks`.
* Added tests for `GET /api/tasks/:id`.
* Added tests for `POST /api/tasks`.
* Added tests for `PUT /api/tasks/:id`.
* Added tests for `DELETE /api/tasks/:id`.
* Added tests for invalid request data.
* Added tests for invalid and missing task IDs.
* Updated tests to use the NestJS application instance instead of the old Express app import.

### Changes Rejected or Modified

No frontend tests or authentication tests were added in this step. Authentication and authorization testing will be handled in Week 3 after JWT auth is implemented.

### Final Result

The backend now has API tests for the main NestJS REST endpoints and error paths, completing the testing requirement for the Week 2 backend task.

## Prompt 11 — Add JWT Authentication Foundation

**Tool Used:** Codex Agent

### Prompt

I am starting Week 3 of my task manager app. Go through the NestJS backend and add the authentication foundation.

Add user registration and login using JWT authentication. Store hashed passwords, add a role field to the User model, and return a JWT token on successful login. Keep this focused on authentication only for now. Do not connect the frontend yet.

### AI Response Summary

Codex Agent helped add the initial JWT authentication setup to the NestJS backend. It updated the user model, added password hashing, and planned register/login endpoints for authentication.

### My Review

I reviewed the auth setup and confirmed that this is the correct first step for Week 3 before protecting task routes or connecting the frontend.

### Changes Accepted

- Added authentication-related dependencies.
- Updated the User model with password hash and role fields.
- Planned register and login endpoints.
- Added JWT-based authentication foundation.

### Changes Rejected or Modified

Frontend integration and role-based route protection were not added yet because this step only covers the initial authentication foundation.

### Final Result

The backend is ready for implementing JWT registration and login as the first Week 3 task.

## Prompt 13 — Protect Task Routes with JWT and Roles

**Tool Used:** Codex Agent

### Prompt

I am working on Week 3 of my task manager app. Go through the NestJS backend and protect the task routes using JWT authentication.

Use the JWT token from login to identify the current user. Make task creation use the authenticated user instead of taking userId from the request body. Add a role-based authorization rule so only admin users can delete tasks. Keep frontend integration for a later step.

### AI Response Summary

Codex Agent added JWT-based route protection for the task API. It created an auth guard to verify Bearer tokens, added a roles decorator and roles guard, and updated task routes to use the authenticated user from the JWT payload.

### My Review

I reviewed the implementation and confirmed that task routes are now protected. Normal users can access their own tasks, while delete access is restricted to admin users as the role-based authorization rule.

### Changes Accepted

* Added JWT auth guard.
* Added authenticated user request type.
* Added roles decorator.
* Added roles guard.
* Protected task routes with JWT authentication.
* Updated task creation to use the authenticated user ID.
* Updated task access to respect task ownership.
* Added admin-only delete rule.
* Updated seed data with an admin user for testing.

### Changes Rejected or Modified

Frontend integration was not added yet because this step focuses only on backend authentication and authorization.

### Final Result

The backend task API is now protected with JWT authentication, and task deletion is restricted to admin users.

## Prompt 14 — Update Backend Tests for Auth-Protected Task Routes

**Tool Used:** Codex Agent

### Prompt

I am working on Week 3 of my task manager app. The task routes are now protected with JWT authentication and task deletion is admin-only.

Go through the backend tests and update them so they cover authentication, protected CRUD routes, missing token errors, normal user access, admin access, validation errors, and forbidden actions.

### AI Response Summary

Codex Agent updated the backend API tests to account for JWT-protected task routes. The tests now create normal and admin users, log them in to get tokens, and use those tokens to test protected task CRUD behavior.

### My Review

I reviewed the updated tests and confirmed that they now match the Week 3 backend behavior. The tests check authentication, ownership-based task access, admin-only deletion, validation failures, invalid IDs, and missing task errors.

### Changes Accepted

* Added tests for user registration.
* Added tests for user login.
* Added tests for invalid login.
* Added tests for duplicate registration.
* Added tests for missing JWT token.
* Updated task CRUD tests to use Bearer tokens.
* Added tests for normal users only seeing their own tasks.
* Added tests for admin users seeing all tasks.
* Added tests for forbidden access to another user’s task.
* Added tests for admin-only task deletion.

### Changes Rejected or Modified

Frontend integration tests were not added in this step because this task focused only on backend API tests after authentication and authorization.

### Final Result

The backend test suite now covers Week 3 authentication, authorization, protected task CRUD behavior, and important error paths.

## Prompt 15 — Connect Frontend to Backend with Authentication

**Tool Used:** Codex Agent

### Prompt

I am working on Week 3 of my task manager app. The NestJS backend now has JWT authentication and protected task routes.

Go through the week1-frontend-app folder and connect the React frontend to the backend. Add login and register pages, store the JWT access token in localStorage, protect the task routes, and replace the mock task API with real backend API calls. The frontend should support login, viewing tasks, adding tasks, updating tasks, and handling the admin-only delete rule.

### AI Response Summary

Codex Agent connected the React frontend to the NestJS backend. It added frontend authentication, JWT storage, protected routes, real auth API calls, and real task API calls using the backend endpoints.

### My Review

I reviewed the implementation and confirmed that the frontend now uses the backend instead of mock task data. The app supports login-based access, and task requests include the JWT token in the Authorization header.

### Changes Accepted

* Added backend API request helper.
* Added login page.
* Added register page.
* Added AuthContext.
* Added JWT storage in localStorage.
* Added protected frontend routes.
* Updated navigation for login/logout state.
* Replaced mock task API with real backend API calls.
* Updated task list to load tasks from the backend.
* Updated add task flow to create tasks through the backend.
* Updated task update/delete actions to use backend endpoints.

### Changes Rejected or Modified

No new backend authentication logic was added in this step because the backend auth was already implemented. This step focused on frontend-backend integration.

### Final Result

The frontend is now connected to the backend and supports login-based task management with JWT-protected API calls.

## Prompt 16 — Add Happy Path Integration Test

**Tool Used:** Codex Agent

### Prompt

I am working on Week 3 of my task manager app. The backend now has JWT authentication, protected task routes, and admin-only task deletion.

Go through the backend tests and add one integration test that runs the happy path end-to-end. The test should register a user, log in, create a task, fetch tasks, update the task, fetch it again, delete it using an admin token, and confirm it was deleted.

### AI Response Summary

Codex Agent added a happy path integration test using Vitest and Supertest. The test runs through the main backend flow using real API requests against the NestJS app.

### My Review

I reviewed the test and confirmed that it verifies the complete auth and task workflow instead of only testing isolated endpoints. It covers registration, login, JWT-protected task creation, task listing, task update, single task fetch, admin deletion, and deleted-task verification.

### Changes Accepted

- Added an end-to-end happy path integration test.
- Tested user registration.
- Tested user login.
- Tested JWT-protected task creation.
- Tested fetching authenticated user tasks.
- Tested updating a task.
- Tested fetching a single task.
- Tested admin-only task deletion.
- Tested that deleted tasks return 404.

### Changes Rejected or Modified

No frontend browser automation was added in this step because the requirement could be satisfied with an API-level integration test using Supertest.

### Final Result

The backend now includes a Week 3 happy path integration test covering auth and CRUD behavior end-to-end.

# Prompt 17 — Scaffold the Agentic Environment and Free LLM

**Tool Used:** Codex Agent  

## Prompt

I am starting Phase 2 (Agentic AI). Create a new folder named `week4-agent` and scaffold a Python environment for building a LangGraph agent.

Set up a virtual environment, a `requirements.txt` containing `langgraph`, `langchain-core`, `langchain-openai`, `python-dotenv`, and `pypdf`. Then, create a `main.py` file that initializes a LangChain `ChatOpenAI` client pointing to the OpenRouter API base URL (`https://openrouter.ai/api/v1`) so I can use the free model `meta-llama/llama-3-8b-instruct`. Keep the implementation limited to just the LLM initialization and a simple test completion.

## AI Response Summary

Codex Agent created the `week4-agent` directory and scaffolded the Python LangGraph environment. It set up the `requirements.txt` with the necessary dependencies, generated a `.env` template for the OpenRouter API key, and wrote a `main.py` script that successfully initializes the LLM using OpenRouter's free tier and runs a basic test prompt.

## My Review

I reviewed the environment setup and confirmed that it bypasses paid API costs by properly configuring the OpenRouter endpoint for free open-source models. This establishes the necessary baseline for building out the agent primitives before adding complex tools or routing.

## Changes Accepted

- Created the `week4-agent` directory.
- Added `requirements.txt` with the required LangChain and LangGraph dependencies.
- Added a `.env` file for API key management.
- Added `main.py` with `ChatOpenAI` configured for OpenRouter.
- Verified the model can generate a basic response.

## Changes Rejected or Modified

- No agent tools, memory, or complex graph logic were added yet, as this step was strictly for environment configuration and validating the free LLM connection.

## Final Result

The Python environment is scaffolded, dependencies are installed, and the application successfully communicates with a free LLM via OpenRouter.

# Prompt 18 — Build the Web-Search Skill

**Tool Used:** Codex Agent

## Prompt

I am working on Phase 2 of my internship. Go into the `week4-agent` folder and add a web-search skill for the agent.

Create a new file called `tools.py`. Inside, use the `@tool` decorator from LangChain to define a function called `web_search` that takes a query string. Use the `requests` library to hit the free SerpAPI developer API (read the API key from the `.env` file). The function should parse the JSON response and return a clean text summary of the top organic search results.

## AI Response Summary

Codex Agent created `tools.py` and implemented the `web_search` skill using the `@tool` decorator. It integrated the search API using the `requests` library, handled the API key through environment variables, and implemented parsing logic to extract and return the textual snippets from the top three organic search results.

## My Review

I reviewed the implementation and confirmed it satisfies the project requirements for adding a web-search capability to the research agent. The tool is properly typed and decorated, making it compatible with LangGraph's tool node execution. It performs live API requests instead of relying on mock data.

## Changes Accepted

- Created `tools.py`.
- Added the `web_search` function using the `@tool` decorator.
- Implemented HTTP request logic targeting the SerpAPI endpoint.
- Added JSON parsing to extract the top organic search snippets.
- Added error handling for missing API keys and HTTP request failures.

## Changes Rejected or Modified

- Verified that no mock data was used; the tool performs live requests to the SerpAPI endpoint in accordance with the project requirements.

## Final Result

The agent now includes a fully functional web-search skill registered as a LangChain tool. It can retrieve live search results from the internet, parse the top organic results, and return a clean text summary for use within the agent workflow.

# Prompt 19 — Build the File-Read Plugin

**Tool Used:** Codex Agent  

## Prompt

I am working on Phase 2 of my internship. Go into the `tools.py` file in the `week4-agent` folder and add a file-read plugin.

Define a new tool called `read_local_file` using the `@tool` decorator. It should take a file path as a string. If the file is a `.txt` file, read and return the text. If the file is a `.pdf` file, use the `pypdf` library to extract and return the text from all pages. Handle cases where the file does not exist.

## AI Response Summary

Codex Agent appended the `read_local_file` plugin to `tools.py`. It implemented logic to detect the file extension, using standard Python file I/O for `.txt` files and the `pypdf` `PdfReader` class to extract text from all pages of PDF documents. The implementation also includes error handling for missing files and unsupported file formats.

## My Review

I reviewed the implementation and confirmed it successfully adds a file-read plugin that enables the agent to process both `.txt` and `.pdf` files. The tool correctly parses file contents and returns them as plain text, making them suitable for use within the LLM's context window.

## Changes Accepted

- Added the `read_local_file` tool to `tools.py`.
- Implemented `.txt` file reading using Python's built-in `open()` function.
- Implemented `.pdf` text extraction using the `pypdf` library.
- Added an `os.path.exists()` check to handle missing files.
- Added error handling for unreadable PDF files and unsupported file types.

## Changes Rejected or Modified

- Ensured the tool remains read-only with no file writing or execution capabilities.
- Restricted supported file types to `.txt` and `.pdf` to align with the project requirements and maintain security.

## Final Result

The agent's toolset now includes a file-read plugin capable of reading local text and PDF documents. This enables the agent to ingest document contents as context while safely handling missing files and unsupported formats.


# Prompt 20 — Implement the Timestamp Hook and Memory Layer

**Tool Used:** Codex Agent  

## Prompt

I am working on Phase 2 of my internship. Update `main.py` in the `week4-agent` folder to assemble the LangGraph agent with memory and a pre-action hook.

First, create a hook that logs every tool call with timestamps. Subclass LangChain's `BaseCallbackHandler`, override `on_tool_start`, and print the tool name, arguments, and the exact UTC timestamp.

Next, define an `AgentState` `TypedDict` using LangGraph's `add_messages` reducer so the agent recalls facts from earlier in the session. Finally, wire the LLM, the tools (`web_search` and `read_local_file`), and the state together using LangGraph's `create_react_agent`.

## AI Response Summary

Codex Agent updated `main.py` to assemble the complete LangGraph agent pipeline. It implemented a `ToolTimestampLogger` callback to intercept and log tool executions with UTC timestamps. It also defined an `AgentState` using the `add_messages` reducer to maintain conversational memory and configured the agent with `create_react_agent` to integrate the LLM and the available tools.

## My Review

I reviewed the implementation and confirmed it satisfies the core requirements for the project. The callback handler correctly logs tool invocations with timestamps, while the `AgentState` enables in-session memory through LangGraph's message reducer. The agent is properly configured to use both the `web_search` and `read_local_file` tools within the ReAct execution loop.

## Changes Accepted

- Added the `ToolTimestampLogger` class by subclassing `BaseCallbackHandler`.
- Implemented UTC timestamp logging within the `on_tool_start` callback.
- Added the `AgentState` `TypedDict` using `Annotated` and the `add_messages` reducer.
- Imported and registered the `web_search` and `read_local_file` tools from `tools.py`.
- Instantiated the LangGraph ReAct agent using `create_react_agent`.

## Changes Rejected or Modified

- Did not implement a vector database or long-term memory layer, as the `add_messages` reducer provides sufficient in-context memory for the current phase of the project.

## Final Result

The agent framework is now fully assembled with a ReAct architecture, persistent session memory, and a callback hook that logs every tool execution with precise UTC timestamps. These additions provide multi-step reasoning, conversational context retention, and improved observability during agent execution.