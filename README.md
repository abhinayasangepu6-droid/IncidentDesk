# IncidentDesk

A MERN-stack incident management application designed for DevOps and
support teams. It helps teams record service incidents, assign owners,
set severity levels, and track incident status from Open to
Investigating to Resolved.

## Problem Statement

Small engineering and support teams sometimes track service issues
through chat messages or spreadsheets. This makes it difficult to
maintain incident history and understand which issues are still
unresolved.

IncidentDesk provides a centralized dashboard where teams can create,
manage, search, filter, and track incidents.

## Features

-   Create, view, edit, and delete incidents (CRUD operations).
-   Set severity levels: Low, Medium, High, and Critical.
-   Track incident statuses: Open, Investigating, and Resolved.
-   Assign incidents to team members.
-   Search incidents by title or service.
-   Filter incidents by status and severity.
-   Paginated incident listing.
-   Dashboard statistics showing incident status information.
-   Input validation and error handling.
-   Persistent data storage using MongoDB.

## Tech Stack

  Technology      Purpose
  --------------- -------------------------------------
  React           Frontend user interface
  Vite            Frontend development and build tool
  Node.js         Backend runtime
  Express.js      REST API development
  MongoDB Atlas   Cloud database
  Mongoose        MongoDB object modelling
  Jest            Backend testing
  Supertest       API endpoint testing

## Project Structure

``` text
IncidentDesk/
├── client/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── tests/
│   ├── package.json
│   └── .env.example
├── screenshots/
├── .gitignore
└── README.md
```

## How It Works

1.  Users create incidents by entering the incident title, service name,
    severity, and other required details.
2.  Incidents are stored in MongoDB.
3.  Users view and manage incidents through the dashboard.
4.  Incidents can be assigned to team members.
5.  Users update incident status as the issue progresses.
6.  Search and filters help users find specific incidents.
7.  Dashboard statistics provide an overview of incident statuses.

## API Endpoints

The backend provides REST API endpoints for incident management.

  Method   Endpoint               Description
  -------- ---------------------- ----------------------------
  GET      `/api/incidents`       Retrieve incidents
  POST     `/api/incidents`       Create a new incident
  GET      `/api/incidents/:id`   Retrieve an incident by ID
  PUT      `/api/incidents/:id`   Update an incident
  DELETE   `/api/incidents/:id`   Delete an incident

## Installation and Setup

### Prerequisites

-   Node.js and npm
-   MongoDB Atlas account or local MongoDB installation
-   Git

### 1. Clone the Repository

``` bash
git clone https://github.com/abhinayasangepu6-droid/IncidentDesk.git
cd IncidentDesk
```

### 2. Backend Setup

``` bash
cd server
npm install
```

Create a `.env` file inside the `server` folder and add:

``` env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Replace `YOUR_MONGODB_CONNECTION_STRING` with your MongoDB connection
string.

Start the backend server:

``` bash
npm run dev
```

### 3. Frontend Setup

Open another terminal from the project root:

``` bash
cd client
npm install
npm run dev
```

The frontend development server runs at `http://localhost:5173`.

The backend server runs at `http://localhost:5000`.

## Testing

Backend tests are written using Jest and Supertest.

Run the backend test suite from the `server` directory:

``` bash
npm test -- --runTestsByPath tests/incident.test.js
```

**Test Result:** All 23 backend tests passed during independent test
execution.

## Screenshots

### Dashboard
![IncidentDesk Dashboard](screenshots/Dashboard.png)

### Create Incident
![Adding an Incident](screenshots/Adding%20incident.png)

### Update Incident
![Updating an Incident](screenshots/updating%20incident.png)

### Delete Incident
![Deleting an Incident](screenshots/Deleting%20incident.png)

### Severity
![Severity Levels](screenshots/severity.png)

### Search Incidents
![Searching Incidents](screenshots/Searching.png)

### Pagination
![Multi-page Support](screenshots/multi%20page%20support.png)

## Known Limitations

-   The application does not currently include user authentication or
    role-based access control.
-   Incident creation and management are performed manually.
-   It does not automatically monitor infrastructure or detect
    incidents.

## AI Development Experience (Code0)

Code0 was used as an AI-assisted development tool to analyze, review,
and improve the IncidentDesk backend.

### 1. Backend Request Validation and Error Handling

-   **Task:** Review and improve request body validation and error
    handling.
-   **Code0 Assistance:** Implemented safer handling of malformed JSON,
    oversized payloads, null values, arrays, and invalid request body
    types.
-   **Independent Review:** Reviewed the changes in `server/src/app.js`
    and `server/src/middleware/errorHandler.js`.
-   **Outcome:** Improved handling of invalid requests with appropriate
    HTTP error responses.

### 2. Incident Controller Validation

-   **Task:** Identify and fix validation issues in the incident
    controller.
-   **Code0 Assistance:** Improved request body checks, empty and
    unknown-only update handling, pagination validation, and search
    input length validation.
-   **Independent Review:** Reviewed the changes in
    `server/src/controllers/incidentController.js`.
-   **Outcome:** Improved API input validation while preserving valid
    CRUD operations.

### 3. MongoDB Schema and Data Consistency

-   **Task:** Improve incident model validation and maintain resolved
    timestamp consistency.
-   **Code0 Assistance:** Added a 100-character maximum for the assignee
    field and implemented status-based `resolvedAt` consistency for
    document saves and query updates.
-   **Independent Review:** Reviewed the changes in
    `server/src/models/Incident.js`.
-   **Outcome:** Improved data validation and consistency when incidents
    are resolved or reopened.

### 4. Backend Regression and Edge-Case Testing

-   **Task:** Add tests for the backend validation improvements.
-   **Code0 Assistance:** Added regression tests covering malformed
    JSON, invalid request bodies, empty updates, pagination, search,
    assignee validation, and resolved timestamp behaviour.
-   **Independent Testing:** Executed the Jest and Supertest test suite
    separately.
-   **Outcome:** All 23 backend tests passed.

### Additional Code0 Usage

Code0 was also used to analyze the project architecture and review
backend APIs for potential bugs, security concerns, incorrect HTTP
status codes, and missing validations. The findings helped identify
areas for improvement in the backend implementation.

**Note:** Code0 assisted with implementation and test creation. The
final test execution and verification of all 23 passing tests were
performed independently.

## Repository

GitHub: https://github.com/abhinayasangepu6-droid/IncidentDesk
