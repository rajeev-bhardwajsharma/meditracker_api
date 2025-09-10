# MediTracker API

A simple RESTful API to manage medication schedules. This project was built with Node.js and Express.js to demonstrate core backend development skills.

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** In-Memory JavaScript Array (for development)
- **Testing:** Postman

---

## API Endpoints

The base URL is `http://localhost:3000`

| Method | Endpoint                  | Description                     |
|--------|---------------------------|---------------------------------|
| `GET`    | `/api/medications`        | Get a list of all medications.  |
| `GET`    | `/api/medications/:id`    | Get a single medication by ID.  |
| `POST`   | `/api/medications`        | Create a new medication.        |
| `DELETE` | `/api/medications/:id`    | Delete a medication by ID.      |

### Example `POST` Request Body

When creating a new medication, send a JSON object in the request body with the following format:

```json
{
    "name": "Ibuprofen",
    "dosage": "200mg",
    "timeOfDay": "As needed"
}
```
