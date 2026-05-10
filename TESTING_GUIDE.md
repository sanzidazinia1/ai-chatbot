# NUB Chatbot - Testing Guide

## Prerequisites

- **Node.js 20+** installed
- **PostgreSQL** running locally (Homebrew: `brew services start postgresql@16`)
- Database `university_chatbot` exists

If the database doesn't exist, create it:

```bash
createdb university_chatbot
```

---

## Step 1: Install & Start

```bash
npm install
npm run dev
```

Server starts at **http://localhost:3000**

---

## Step 2: Seed the Database

This creates the admin user and loads knowledge base entries into PostgreSQL.

```bash
curl -X POST http://localhost:3000/api/seed
```

Expected response:

```json
{
  "message": "Seed completed",
  "admin": "created (admin@nub.ac.bd / admin123)",
  "knowledge": "seeded 10 entries"
}
```

> Tables are auto-created by TypeORM (`synchronize: true`). No manual migration needed.

---

## Step 3: Test the Chatbot (Frontend)

1. Open **http://localhost:3000**
2. Click the **chat bubble** (bottom-right corner)
3. Fill in the **pre-chat form**:
   - Full Name: `Your Name`
   - Mobile: `01XXXXXXXXX`
   - Email: `you@example.com`
4. Click **Start Chat**
5. You should see: *"Hello [Your Name]! I am the NUB Assistant..."*
6. Try these messages:
   - `hello` — triggers greeting from knowledge base
   - `admission` — returns admission info
   - `courses` — returns course list
   - `fees` — returns fee structure
   - `contact` — returns NUB contact info
   - `What is machine learning?` — triggers AI response (Groq/Llama)
   - `Tell me about campus life` — triggers AI response

> **Quick replies** at the bottom of the chat are scrollable shortcuts.

---

## Step 4: Test the Admin Panel

### Login

1. Go to **http://localhost:3000/admin/login**
2. Login with:
   - Email: `admin@nub.ac.bd`
   - Password: `admin123`

### Dashboard

- **http://localhost:3000/admin/dashboard**
- Shows total conversations count and knowledge entries count

### Knowledge Base

- **http://localhost:3000/admin/knowledge**
- View all knowledge base entries
- **Add** new entries (keywords + reply)
- **Edit** existing entries
- **Enable/Disable** entries
- **Delete** entries

### Conversations

- **http://localhost:3000/admin/conversations**
- Shows all chat sessions with **user name, email, phone**
- Click a conversation to see the **full chat history** (bubble-style)
- **Search bar** — search by name, email, or phone number

---

## Step 5: Test the Website Pages

| Page | URL | What to Check |
|------|-----|---------------|
| Home | http://localhost:3000 | Hero section, stats, features, announcements |
| Departments | http://localhost:3000/departments | 6 department cards with programs |
| Courses | http://localhost:3000/courses | Filter buttons, 13 course cards |
| Admission | http://localhost:3000/admission | Timeline, requirements, dates |
| Contact | http://localhost:3000/contact | Contact form, info cards, offices |

- The **chatbot widget** should appear on all website pages (bottom-right)
- The **navbar** should highlight the active page
- **Mobile**: resize browser to test responsive layout + hamburger menu

---

## API Endpoints Reference

### Public

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat` | Send chat message, get bot reply |
| POST | `/api/seed` | Seed DB (dev only) |

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login, returns JWT |
| GET | `/api/auth/me` | Get current user (requires JWT) |

### Admin (requires JWT in `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/conversations` | List conversations (supports `?search=`) |
| GET | `/api/admin/conversations/:id` | Get conversation with full messages |
| GET | `/api/admin/knowledge` | List knowledge entries |
| POST | `/api/admin/knowledge` | Create knowledge entry |
| PUT | `/api/admin/knowledge/:id` | Update knowledge entry |
| DELETE | `/api/admin/knowledge/:id` | Delete knowledge entry |

---

## Chat API Test (curl)

```bash
# First message with user info (creates new session)
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "hello",
    "userInfo": {
      "name": "Test User",
      "email": "test@example.com",
      "mobile": "01700000000"
    }
  }'

# Follow-up message (use conversationId from previous response)
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "tell me about admission",
    "conversationId": "PASTE-CONVERSATION-ID-HERE"
  }'
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `database "..." does not exist` | Run `createdb university_chatbot` |
| Seed says "already exists" | Tables/data already seeded, safe to ignore |
| Chat returns fallback message | Check `GROQ_API_KEY` in `.env.local` is valid |
| 500 error on chat | Check PostgreSQL is running: `brew services list` |
| Admin login fails | Re-run seed: `curl -X POST http://localhost:3000/api/seed` |
| Old bot greeting text | Re-seed after clearing DB to load updated responses |

---

## Environment Variables (.env.local)

```
DATABASE_URL=postgresql://ansaralisarkar@localhost:5432/university_chatbot
JWT_SECRET=super-secret-jwt-key-change-in-production
GROQ_API_KEY=your-groq-api-key
```
