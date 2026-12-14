# MediCare Pharmacy

## Project Overview

MediCare Pharmacy is a React-based pharmacy medicine management application developed as part of the Moringa School Summative Lab.

The application allows administrators to view, search, add, edit, and delete medicine records.

It demonstrates React Hooks, client-side routing, CRUD operations, API integration, responsive design, and automated testing.

The application uses fictional medicine records for educational purposes.

## Features

- View available medicines.
- Search medicines dynamically by name.
- Add new medicines.
- Edit medicine details and prices.
- Delete medicines with confirmation.
- Display medicine categories and prices in Kenyan Shillings (KES).
- Identify medicines requiring prescriptions.
- Navigate between pages using React Router.
- Display responsive medicine cards and forms.
- Handle API loading and error states.

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- JSON Server
- CSS
- Vitest
- React Testing Library
- Git and GitHub

## Application Pages

| Page | Description |
|------|-------------|
| Home | Introduces MediCare Pharmacy and its services. |
| Medicines | Displays medicines and supports searching, editing, and deleting. |
| Add Medicine | Allows administrators to register new medicines. |
| Edit Medicine | Allows administrators to update existing medicine records. |

## Application Routes

| Route | Component |
|-------|-----------|
| `/` | Home |
| `/medicines` | Medicines |
| `/add-medicine` | AddMedicine |
| `/edit-medicine/:id` | EditMedicine |

## Sample Medicines

The application contains six initial medicine records:

1. Paracetamol
2. Amoxicillin
3. Ibuprofen
4. Cetirizine
5. Omeprazole
6. Metformin

Each medicine contains:

- ID
- Name
- Price
- Category
- Prescription requirement

The initial records are stored in `db.json`.

## Installation and Setup

### Prerequisites

Ensure Node.js and npm are installed.

### 1. Clone the Repository

```bash
git clone https://github.com/rufusmidumbi-png/medicare-pharmacy.git
```
### 2. Navigate to the Project Folder

```bash
cd medicare-pharmacy
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start JSON Server

Open a terminal and run:

```bash
npx json-server db.json --port 3001
```

The simulated backend runs at:

http://localhost:3001/medicines

### 5. Start the React Application

Open a second terminal and run:

```bash
npm run dev
```

Open the local address displayed by Vite, normally:

http://localhost:5173/

Both servers must be running for the application to work correctly.

## CRUD Operations

MediCare Pharmacy uses JSON Server to simulate backend persistence.

| Operation | HTTP Method | Description |
|-----------|-------------|-------------|
| Read | GET | Retrieves medicine records. |
| Create | POST | Adds new medicines. |
| Update | PATCH | Updates existing medicine details. |
| Delete | DELETE | Removes medicines from the database. |

API endpoint:

`http://localhost:3001/medicines`

## React Hooks

The application uses standard React Hooks:

- `useState` for managing component state.
- `useEffect` for fetching medicine information.

It also uses a custom hook:

### useMedicines

Located at:

`src/hooks/useMedicines.js`

The custom hook manages:

- Medicine data
- Loading states
- API errors
- Data fetching

React Router hooks include:

- `useNavigate`
- `useParams`

## Testing

Automated testing is implemented using Vitest and React Testing Library.

The tests cover:

- Home page content
- Medicine display
- Medicine prices
- Prescription indicators
- Dynamic medicine search
- Add Medicine form
- POST requests
- Edit Medicine form
- PATCH requests
- DELETE requests
- Client-side navigation

### Run All Tests

```bash
npx vitest run
```

### Latest Verified Test Results

- Test files passed: 5
- Tests passed: 19
- Tests failed: 0

## Code Quality

### Run ESLint

```bash
npm run lint
```

### Build for Production

```bash
npm run build
```

The application has successfully passed ESLint and the production build.

## Project Structure

```text
medicare-pharmacy/
├── public/
├── src/
│   ├── assets/
│   ├── hooks/
│   │   └── useMedicines.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Medicines.jsx
│   │   ├── AddMedicine.jsx
│   │   └── EditMedicine.jsx
│   ├── tests/
│   │   ├── Home.test.jsx
│   │   ├── Medicines.test.jsx
│   │   ├── AddMedicine.test.jsx
│   │   ├── EditMedicine.test.jsx
│   │   └── App.test.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│   └── setupTests.js
├── db.json
├── package.json
├── vite.config.js
└── README.md
```

## Screenshots

### Home Page

![MediCare Pharmacy Home Page](screenshots/MediCareHome.png)

### Medicines Page

![MediCare Pharmacy Medicines Page](screenshots/MediCareMedicines.png)

## Known Limitations

- The application is an educational prototype.
- JSON Server is used instead of a production database.
- User authentication is not implemented.
- Online payments are not supported.
- Prescription uploads and verification are not implemented.
- The application does not authorize medicine dispensing.
- The frontend requires the JSON Server backend to be running.
- The application has not been deployed to a production hosting service.

## Future Improvements

Possible improvements include:

- Administrator authentication
- Medicine stock management
- Expiry-date tracking
- Prescription submission and review
- Secure backend integration
- Deployment to a hosting platform

## Author

Rufus Midumbi

## Disclaimer

MediCare Pharmacy is developed for educational purposes only.

The medicine records and prices are illustrative. The application is not intended for real prescription verification, medical advice, or medicine dispensing.