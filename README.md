# Library-Management-System
A Library Management System built using Angular, Node.js, Express.js, and MongoDB. Features include book browsing and searching, book borrowing and returns, member and librarian roles, loan tracking, due-date management, and overdue status monitoring.

## 1. Technologies Used

**Frontend**
- Angular
- TypeScript
- HTML and CSS
- Angular Forms
- Angular HttpClient

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## 2. Features

### Member
- Browse and search books by title or author.
- View available copies of books.
- Borrow available books.
- View personal active loans and due dates.
- Return borrowed books.
- Identify overdue loans.

### Librarian
- View all active loans.
- View member and book details.
- Monitor due dates and overdue loans.
- Return books on behalf of members.

### Business Rules
- Each borrowed book has a 14-day loan period.
- A member can have a maximum of 3 active loans.
- Books cannot be borrowed when no copies are available.
- Overdue status is calculated dynamically using the due date.
- Returned loans are marked with a return date.

## 3. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)
- Angular CLI

Install Angular CLI:

```bash
npm install -g @angular/cli
```

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd library-management
```

### Step 2: Backend Setup

Navigate to the backend folder:

```bash
cd library-backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB connection string.

Seed the database with sample users and books:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:8000
```

**Note:** The seed script clears existing users and books before inserting sample data. Run it only when you intend to reset the sample data.

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd library-frontend
```

Install dependencies:

```bash
npm install
```

Start the Angular application:

```bash
ng serve
```

Open the application:

```text
http://localhost:4200
```

## 4. Mock Users

The application does not implement real authentication. Users can be selected from the dropdown to simulate different roles.

The sample users created by the seed script are:

| Name | Role |
|---|---|
| Alice | Member |
| Rahul | Member |
| Priya | Member |
| Library Admin | Librarian |

### How Mock User Selection Works

- Selecting a member allows access to member-specific functionality.
- Selecting the librarian allows access to all active loans and librarian return functionality.
- The selected user's ID is sent to the backend using the `X-User-Id` request header.
- Backend middleware identifies the selected user and checks their role.

**Note:** This is a mock identity mechanism for demonstration purposes, not production authentication or security.

## 5. Data Models

The application uses three MongoDB collections: `Users`, `Books`, and `Loans`.

### User Model

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| name | String | User|
| role | String | User|


### Book Model

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| title | String | Required true|
| author | String | Required true|
| totalCopies | Number | Required true, min: 0|

### Loan Model

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| user | ref from book | Required true|
| book | String | Required true|
| dueDate | Date | Required true|
| returnDate | Date | Required true|

## 6. API Endpoints

Base URL: `http://localhost:8000/api`

### User API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/users` | Get all mock users with their roles. |

### Loan APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/loans` | Borrow an available book. |
| GET | `/loans/my` | View the selected member's active loans. |
| GET | `/loans` | View all active loans (Librarian only). |
| PATCH | `/loans/:id/return` | Return a borrowed book. |

**Required Header for Loan APIs:**

```http
X-User-Id: USER_ID
```

**Borrow a Book – POST `/loans`**

Request body:

```json
{
  "bookId": "YOUR_BOOK_ID"
}
```

Expected response: `201 Created` with loan details and a due date 14 days after borrowing.

**Return a Book – PATCH `/loans/:id/return`**

No request body is required. The selected member or librarian must provide their user ID in the `X-User-Id` header.

### Book APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/books` | Get all books with available copies. |
| GET | `/books?search=atomic` | Search books by title. |
| GET | `/books?search=paulo` | Search books by author. |
| GET | `/books/BOOK_ID` | Get details of a specific book. |

**Note:** Loan APIs require the `X-User-Id` header. Member and librarian permissions are checked by the backend.

## 7. AI Tools Usage

I used **ChatGPT** as an AI assistance tool during the development of this Library Management System.

Since I was initially unfamiliar with Angular, I used ChatGPT to support my learning and development process.

### Areas Where AI Assistance Was Used

- **Project Structure:** Getting guidance on organizing the frontend and backend folders, components, services, controllers, models, and routes.
- **Angular Development:** Understanding Angular concepts, TypeScript, standalone components, services, data binding, and API integration.
- **UI Development:** Getting assistance with creating and structuring the user interface using Angular, HTML, and CSS.
- **Debugging:** Identifying errors, understanding error messages, and troubleshooting issues during development.
