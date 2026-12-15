# CRM REST API (Node.js & Express)

## Overview
Backend REST API for capturing public student enquiries and allowing counselors to claim leads inside a CRM workflow.

## Tech Stack
- Node.js & Express.js
- MongoDB (Mongoose ODM)

## API Endpoints
- `POST /api/enquiries` – Public enquiry submission endpoint
- `GET /api/enquiries/unclaimed` – Fetch unclaimed public enquiries
- `PATCH /api/enquiries/:id/claim` – Claim an enquiry for a counselor

## Setup & Run Instructions
1. Clone the repository
2. Run `npm install`
3. Start the server using `node index.js`
