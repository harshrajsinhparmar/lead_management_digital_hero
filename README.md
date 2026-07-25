# Lead Management Platform

A lightweight, production-ready full-stack lead management platform built with Next.js 14, TypeScript, NextAuth v5, Prisma, and PostgreSQL. Designed for small sales teams to capture, track, and convert leads through a sales pipeline.

## 🚀 Key Features

- **Public Lead Capture Form**: Simple form for capturing name, email, phone, company, and message.
- **Interactive Leads Dashboard**: Complete pipeline tracking (7 stages: NEW → CONTACTED → QUALIFIED → PROPOSAL → NEGOTIATION → WON/LOST) with search and status/assignee filters.
- **Role-Based Access Control**:
  - **Admins**: Oversight of all leads, team user administration (creation/deletion), and lead assignment.
  - **Members (Sales Reps)**: Access limited only to their assigned leads, status updates, and note logs.
- **Audit Trails**: Complete activity tracking logged for status adjustments, rep assignments, and notes.
- **Robust Test Suite**: Full unit and integration coverage for validators, auth logic, and API routes.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database ORM**: Prisma ORM with PostgreSQL
- **Authentication**: NextAuth.js (Auth.js v5 beta)
- **Styling**: Tailwind CSS & shadcn/ui
- **Validation**: Zod Schemas
- **Testing**: Vitest

---

## ⚙️ Setup & Installation

### 1. Clone the repository and install dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory and copy the contents from `.env.example`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/lead_db?schema=public"
NEXTAUTH_SECRET="your-generated-jwt-secret-key"
```
> **Tip**: Generate a secure `NEXTAUTH_SECRET` key using:
> `openssl rand -base64 32`

### 3. Initialize the Database & Run Migrations
Sync your database schema and apply migrations:
```bash
npx prisma migrate dev
```

### 4. Seed the Database
Seed the PostgreSQL database with default Admin and Member accounts:
```bash
npx prisma db seed
```

### 5. Launch the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 🔑 Demo Credentials

After seeding the database, use these credentials to test role capabilities:

### 👑 Admin (Sales Manager)
- **Email**: `admin@demo.com`
- **Password**: `password123`

### 👤 Member (Sales Representative)
- **Email**: `member1@demo.com`
- **Password**: `password123`

---

## 🧪 Testing Suite

Run the unit and integration tests using Vitest:
```bash
npm run test
```

---

## 📖 API Documentation

All API routes require JSON payloads. Protected routes require active NextAuth session cookies.

### 🌐 Public Endpoints

#### `POST /api/public/leads`
Capture a new lead submission from the public form.
- **Payload**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+15550001111",
    "company": "Acme Corp",
    "message": "Interested in sales consulting."
  }
  ```
- **Response (`201 Created`)**:
  ```json
  {
    "data": {
      "id": "cuid-lead-123",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+15550001111",
      "company": "Acme Corp",
      "message": "Interested in sales consulting.",
      "status": "NEW",
      "assigneeId": null,
      "createdAt": "2026-07-25T12:00:00Z",
      "updatedAt": "2026-07-25T12:00:00Z"
    }
  }
  ```

---

### 🔒 Authenticated Endpoints (Required Login)

#### `GET /api/leads`
Retrieve leads with pagination and filters.
- **Query Parameters**:
  - `page`: Page number (default: `1`)
  - `limit`: Page items limit (default: `10`)
  - `status`: Filter by status (`NEW`, `QUALIFIED`, etc.)
  - `assigneeId`: Filter by representative ID
  - `search`: Filter by name, email, or company name
- **Note**: Members can only access leads assigned to them.
- **Response (`200 OK`)**:
  ```json
  {
    "data": [...],
    "pagination": {
      "total": 12,
      "page": 1,
      "limit": 10,
      "totalPages": 2
    }
  }
  ```

#### `GET /api/leads/:id`
Fetch a single lead with its assignee, complete notes, and activity history logs.
- **Response (`200 OK`)**:
  ```json
  {
    "data": {
      "id": "cuid-123",
      "name": "John Doe",
      "email": "john@example.com",
      "status": "NEW",
      "assignee": { "id": "rep-1", "name": "Jane Representative", "email": "jane@demo.com" },
      "notes": [...],
      "activities": [...]
    }
  }
  ```

#### `PATCH /api/leads/:id`
Modify status and assignee fields.
- **Payload**:
  ```json
  {
    "status": "CONTACTED",
    "assigneeId": "rep-1"
  }
  ```
- **Note**: Only Admins can modify the `assigneeId` field.
- **Response (`200 OK`)**: Returns the updated Lead object.

#### `POST /api/leads/:id/notes`
Add a timestamped comment/note to a lead.
- **Payload**:
  ```json
  {
    "content": "Called John and left a voicemail."
  }
  ```
- **Response (`201 Created`)**: Returns the created Note object.

---

### 👑 Admin Only Endpoints (Required Admin Role)

#### `GET /api/users`
Get all registered team members.

#### `POST /api/users`
Register a new representative.
- **Payload**:
  ```json
  {
    "name": "Jane Member",
    "email": "jane@demo.com",
    "password": "securepassword",
    "role": "MEMBER"
  }
  ```

#### `DELETE /api/users?id=:userId`
Revoke and delete a team member account (prevents self-deletion).

---

## 🛡️ License

Built for the Digital Heroes Training Task. Linked to [digitalheroesco.com](https://digitalheroesco.com).
