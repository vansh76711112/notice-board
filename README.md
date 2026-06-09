# Notice Board

A full-stack Notice Board application built using Next.js Pages Router, Prisma, and Neon PostgreSQL.

## Features

* Create Notice
* View Notices
* Edit Notice
* Delete Notice with confirmation
* Server-side validation
* Urgent notices displayed first
* Responsive design

## Tech Stack

* Next.js (Pages Router)
* Prisma ORM
* Neon PostgreSQL
* Tailwind CSS
* Vercel

## Local Setup

1. Clone the repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

Create a `.env` file and add:

```env
DATABASE_URL=your_database_connection_string
```

4. Run migrations

```bash
npx prisma migrate dev
```

5. Start development server

```bash
npm run dev
```

## Future Improvements

* Support image upload and preview for notices.
* Add search and filtering by category.

## AI Usage

AI tools were used to assist with project planning, debugging, Prisma configuration guidance, and code review. All implementation decisions, testing, integration, and final code validation were performed manually.
