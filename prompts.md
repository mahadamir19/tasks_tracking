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

