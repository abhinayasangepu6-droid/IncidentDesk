# IncidentDesk

A MERN-stack incident management application designed for DevOps and support teams. It helps teams record service incidents, assign owners, set severity levels, and track incident status from Open to Investigating to Resolved.

## Problem Statement

Small engineering and support teams sometimes track service issues through chat messages or spreadsheets. This makes it difficult to maintain incident history and understand which issues are still unresolved.

IncidentDesk provides a centralized dashboard where teams can create, manage, search, filter, and track incidents.

## Features

* Create, view, edit, and delete incidents (CRUD operations).
* Set severity levels: Low, Medium, High, and Critical.
* Track incident statuses: Open, Investigating, and Resolved.
* Assign incidents to team members.
* Search incidents by title or service.
* Filter incidents by status and severity.
* Paginated incident listing.
* Dashboard statistics showing Open, Investigating, and Resolved incidents.
* Frontend and backend validation.
* Centralized error handling with JSON responses.
* MongoDB database integration.

## Technology Stack

|Technology|Purpose|
|-|-|
|React 18|Frontend|
|Vite|Frontend development server|
|Node.js|Backend runtime|
|Express.js|REST API|
|MongoDB|Database|
|Mongoose|MongoDB object modelling|
|Jest|Backend testing|
|Supertest|API testing|

## Project Architecture

```text
incidentdesk/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IncidentForm.jsx
│   │   │   └── IncidentList.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   └── Incident.js
│   │   ├── controllers/
│   │   │   └── incidentController.js
│   │   ├── routes/
│   │   │   └── incidentRoutes.js
│   │   ├── middleware/
│   │   ├── tests/
│   │   │   └── incident.test.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

### How It Works

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests using the API module.
3. Express.js receives the requests through API routes.
4. Controllers process the requests.
5. Mongoose communicates with MongoDB.
6. The server returns JSON responses to the frontend.

## REST API Endpoints

|Method|Endpoint|Description|
|-|-|-|
|GET|`/api/incidents`|Get all incidents|
|GET|`/api/incidents/stats`|Get dashboard statistics|
|GET|`/api/incidents/:id`|Get a specific incident|
|POST|`/api/incidents`|Create an incident|
|PUT|`/api/incidents/:id`|Update an incident|
|DELETE|`/api/incidents/:id`|Delete an incident|

The incident listing endpoint supports search, filtering, and pagination.

## Installation and Setup

### Prerequisites

* Node.js 18 or later
* npm
* MongoDB local installation or MongoDB Atlas account
* Git

### 1\. Clone the repository

```bash
git clone https://github.com/abhinayasangepu6-droid/IncidentDesk.git

cd IncidentDesk```

### 2\. Backend setup

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Configure the MongoDB connection string in `server/.env`.

```env
PORT=5000
MONGO\_URI=YOUR\_MONGODB\_CONNECTION\_STRING
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3\. Frontend setup

Open another terminal:

```powershell
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Running Tests

From the server directory:

```bash
npm test
```

Configure the test MongoDB connection according to the server test configuration before running the tests.

## Screenshots



\## Screenshots



\### Dashboard



!\[IncidentDesk Dashboard](screenshots/Dashboard.png)



\### Create Incident



!\[Adding an Incident](screenshots/Adding%20incident.png)



\### Update Incident



!\[Updating an Incident](screenshots/updating%20incident.png)



\### Delete Incident



!\[Deleting an Incident](screenshots/Deleting%20incident.png)



\### Severity



!\[Severity Levels](screenshots/severity.png)



\### Search Incidents



!\[Searching Incidents](screenshots/Searching.png)



\### Pagination



!\[Multi-page Support](screenshots/multi%20page%20support.png)



\## Known Limitations



\- No authentication or user accounts.

\- Assignee is currently free text and is not linked to user accounts.

\- No real-time incident updates.

\- Test execution requires a configured MongoDB test database.

## AI Development Experience

This section will document the actual use of Code0 during development.

For each task, document:

* The task given to Code0.
* How Code0 assisted.
* What was independently reviewed and tested.
* The final outcome.

Only tasks actually performed using Code0 will be included here.

