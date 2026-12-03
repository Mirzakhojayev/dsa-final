# dsa.uz

A platform for learning Data Structures & Algorithms in Uzbek: read articles, follow a roadmap, and solve coding problems in the browser, LeetCode-style.

## Tech stack

| Part   | Stack |
| ------ | ----- |
| Client | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Monaco Editor, Zustand |
| Server | Node.js, Express 5, MongoDB with Mongoose |
| Code execution | [Judge0 CE](https://judge0.com) (via RapidAPI or self-hosted) |

## Project structure

```
dsa-final/
├── client/                  # Next.js frontend
│   └── src/
│       ├── app/             # Pages: /, /problemset, /problem/[problemId], /login, /signup, /read, /roadmap, /about
│       │   └── components/  # Navbar, Footer, ProblemsTable, Workspace (description + code editor), ...
│       ├── components/ui/   # shadcn/ui components (button, carousel)
│       ├── lib/api.ts       # API client
│       ├── store/           # Zustand stores (selected language, logged-in user)
│       └── types/           # Shared TypeScript types
└── server/                  # Express API
    ├── server.js            # Entry point
    └── src/
        ├── config/          # Judge0 language ids
        ├── controllers/     # Route handlers
        ├── middleware/      # Auth (protect), 404 + error handler
        ├── model/           # Mongoose models (Question, User, Submission, Article)
        ├── routes/          # Express routers
        ├── scripts/         # One-off CLI scripts (make-admin)
        ├── seed/            # Seed data (problems, starter code, editorials, articles) and script
        ├── services/        # Judge0 client, test-case evaluation
        └── utils/           # JWT and excerpt helpers
```

## Getting started

### Prerequisites

- Node.js 20+
- A MongoDB database: run it locally or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Server

```bash
cd server
npm install
cp .env.example .env     # Windows: copy .env.example .env
# edit .env: set MONGO_URL, JWT_SECRET and JUDGE0_API_KEY
npm run seed             # loads the 10 starter problems and the articles
npm run dev              # http://localhost:4002
```

### 2. Client

```bash
cd client
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

### Environment variables

**`server/.env`**

| Variable     | Default                 | Description |
| ------------ | ----------------------- | ----------- |
| `PORT`       | `4002`                  | API port |
| `MONGO_URL`  | (required)              | MongoDB connection string |
| `CLIENT_URL` | `http://localhost:3000` | Origin allowed by CORS |
| `JWT_SECRET` | (required)              | Secret used to sign login tokens; use a long random string |
| `JWT_EXPIRES_IN` | `7d`                | How long a login token stays valid |
| `JUDGE0_URL` | `https://judge0-ce.p.rapidapi.com` | Judge0 base URL (RapidAPI or your own instance) |
| `JUDGE0_API_KEY` | (none)              | RapidAPI key, [free plan here](https://rapidapi.com/judge0-official/api/judge0-ce). Leave empty for a self-hosted Judge0 |
| `JUDGE0_API_HOST` | host of `JUDGE0_URL` | RapidAPI host header |
| `RUN_LIMIT_PER_MINUTE` | `10` | Runs one user may make per minute |
| `RUN_LIMIT_PER_DAY` | `50` | Runs one user may make per day |
| `SUBMIT_LIMIT_PER_MINUTE` | `5` | Submits one user may make per minute |
| `SUBMIT_LIMIT_PER_DAY` | `20` | Submits one user may make per day |

Judge0 language ids are set in [`server/src/config/languages.js`](server/src/config/languages.js). If your Judge0 instance rejects one, check `GET <JUDGE0_URL>/languages` and update the id.

**`client/.env.local`**

| Variable              | Default                 | Description |
| --------------------- | ----------------------- | ----------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4002` | Base URL of the API |

## Scripts

| Location | Command         | What it does |
| -------- | --------------- | ------------ |
| server   | `npm run dev`   | Start the API with auto-reload (nodemon) |
| server   | `npm start`     | Start the API |
| server   | `npm run seed`  | Insert/update the problems and articles from `src/seed/` (safe to re-run) |
| server   | `npm run make-admin -- <email>` | Give an existing user the admin role |
| client   | `npm run dev`   | Start the Next.js dev server |
| client   | `npm run build` | Production build |
| client   | `npm run lint`  | Run ESLint |

## API

Base URL: `http://localhost:4002`

| Method | Endpoint               | Description |
| ------ | ---------------------- | ----------- |
| GET    | `/api/questions`       | List problems (`slug`, `order`, `title`, `difficulty`, `category`, `excerpt`), sorted by `order`. Optional query: `sort=newest`, `limit=N` (max 100) |
| GET    | `/api/questions/:slug` | One problem with description, examples, constraints, starter code and **visible** test cases only. Also `prev`/`next`: `{ slug, title, order }` of the neighbouring problems, or `null` |
| POST   | `/api/questions`       | Create a problem (admin only) |
| PUT    | `/api/questions/:slug` | Update a problem (admin only) |
| DELETE | `/api/questions/:slug` | Delete a problem (admin only) |

Admin-only routes require `Authorization: Bearer <token>` from an admin account.

### Articles

| Method | Endpoint              | Description |
| ------ | --------------------- | ----------- |
| GET    | `/api/articles`       | List articles (`slug`, `title`, `category`, `order`, `excerpt`), sorted by `order` |
| GET    | `/api/articles/:slug` | One article with its `content`, plus `related`: other articles in the same category |
| POST   | `/api/articles`       | Create an article (admin only) |
| PUT    | `/api/articles/:slug` | Update an article (admin only) |
| DELETE | `/api/articles/:slug` | Delete an article (admin only) |

Article `content` uses the same text format as problem descriptions. To add an article, append it to [`server/src/seed/articles.js`](server/src/seed/articles.js) and run `npm run seed`.

### Auth

| Method | Endpoint             | Body                                         | Description |
| ------ | -------------------- | -------------------------------------------- | ----------- |
| POST   | `/api/auth/register` | `{ firstName, lastName, email, password }`   | Create an account (password: 8–72 characters). Returns `{ token, user }` |
| POST   | `/api/auth/login`    | `{ email, password }`                        | Log in. Returns `{ token, user }` |
| GET    | `/api/auth/me`       | (none)                                       | The logged-in user. Requires `Authorization: Bearer <token>` |

New accounts always get the `user` role. To make an existing account an admin:

```bash
cd server
npm run make-admin -- user@example.com
```

### Code runner

Both routes require `Authorization: Bearer <token>` (every run uses the Judge0 quota). `language` is `Cpp`, `Python`, `JavaScript` or `Java`.

| Method | Endpoint      | Body                         | Description |
| ------ | ------------- | ---------------------------- | ----------- |
| POST   | `/api/run`    | `{ slug, language, code }`   | Run code against the problem's **visible** test cases |
| POST   | `/api/submit` | `{ slug, language, code }`   | Run code against **all** test cases and save a submission |

`/api/run` response:

```js
{
  status: "Accepted",   // or the first failing verdict: "Wrong Answer", "Time Limit Exceeded",
                        // "Compilation Error", "Runtime Error", "Internal Error"
  passed: 3, total: 3,
  compileOutput: null,  // compiler message when status is "Compilation Error"
  results: [{ input, expectedOutput, stdout, stderr, verdict, time, memory }]
}
```

`/api/submit` returns the same fields plus `submissionId`, `questionId`, `solved` (true when every test passed), `time` (slowest case, seconds) and `memory` (highest, KB). An accepted submission adds the problem to the user's `solvedQuestions`. Each entry in `results` has `hidden: true|false`; hidden test cases only include `verdict`, `time` and `memory`, never their input or output.

Outputs are compared as JSON when both sides parse (so `[0, 1]` equals `[0,1]`), otherwise as text with trailing whitespace ignored. All test cases are sent to Judge0 in one batch request.

#### Limits

So one account can't use up the whole Judge0 quota, each user has a per-minute and a per-day limit for Runs and for Submits (see the `*_LIMIT_*` variables above). Days start at 00:00 Tashkent time (UTC+5). Admins are not limited. Requests that fail (bad input, Judge0 down) don't count. Counters are stored in MongoDB (`usages` collection) and delete themselves when they expire.

| Method | Endpoint     | Description |
| ------ | ------------ | ----------- |
| GET    | `/api/usage` | What the logged-in user has left. Requires `Authorization: Bearer <token>` |

```js
{
  exempt: false,  // true for admins
  run:    { minute: { limit: 10, used: 2, remaining: 8, resetAt: "..." }, day: { limit: 50, ... } },
  submit: { minute: { ... }, day: { ... } }
}
```

Over a limit, `/api/run` and `/api/submit` answer `429` with a `Retry-After` header (seconds) and:

```js
{ message: "...", limit: { action: "run", window: "day", limit: 50, resetAt: "..." }, retryAfter: 3600 }
```

### Submissions

Both routes require `Authorization: Bearer <token>` and only ever return the logged-in user's own submissions.

| Method | Endpoint               | Description |
| ------ | ---------------------- | ----------- |
| GET    | `/api/submissions/me`  | Your submissions, newest first, **without** code. Optional query: `question=<slug>` (one problem only), `limit=N` (default 20, max 50), `before=<nextCursor>` (next page) |
| GET    | `/api/submissions/me/stats` | Your stats (see below) |
| GET    | `/api/submissions/:id` | One of your submissions **with** its `code`. Someone else's submission gives `404` |

`/api/submissions/me` response:

```js
{
  submissions: [{
    _id, language, status, passed, total, time, memory, createdAt,
    question: { _id, slug, title, difficulty, order }  // null if the problem was deleted
  }],
  nextCursor: "..."  // pass as `before` to load more; null on the last page
}
```

`/api/submissions/me/stats` response:

```js
{
  solved: { all: 4, Easy: 2, Medium: 2, Hard: 0 },    // problems you have solved
  total:  { all: 10, Easy: 4, Medium: 5, Hard: 1 },   // problems on the site
  submissions: { count: 23, accepted: 9, acceptanceRate: 39.1 },  // percent; null before the first submit
  solvedQuestions: [{ _id, slug, title, difficulty, order }]      // sorted by order
}
```

### Errors

Errors are returned as JSON: `{ "message": "..." }` with status `400` (validation), `401` (not logged in / bad credentials), `403` (not an admin), `404` (not found), `409` (duplicate email, `slug` or `order`), `429` (Run/Submit limit reached, see [Limits](#limits), or Judge0 quota used up), `500`, or `502`/`503`/`504` (code runner unavailable, not configured, or timed out).

### Problem format

```js
{
  slug: "two-sum",            // unique, used in URLs: /problem/two-sum
  order: 1,                   // unique, display number
  title: "Two Sum",
  difficulty: "Easy",         // "Easy" | "Medium" | "Hard"
  category: "Array",
  description: "...",         // paragraphs separated by a blank line, `backticks` for inline code
  examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "..." }],
  constraints: ["2 ≤ nums.length ≤ 10^4"],
  testCases: [{ input: "[2,7,11,15]\n9", output: "[0,1]", hidden: false }],
  starterCode: { Cpp: "...", Python: "...", JavaScript: "...", Java: "..." },
  editorial: "## G'oya\n\n...",  // Editorial tab, same format as description plus "## " headings and "- " bullets
  solution: { language: "Python", code: "..." }  // Solution tab
}
```

**Test cases use stdin/stdout** so one code runner works for every language:

- `input`: one JSON value per line, one line per function argument
- `output`: the expected return value as JSON
- Linked lists and trees are passed as arrays (trees in level order, `null` for a missing node)
- `hidden: true` test cases are never sent to the client

**Starter code** is what the editor shows for each language. It has the solution function for the user to fill in, plus an input/output section that reads the test case from stdin, calls the function, and prints the result as JSON. When a problem accepts any order (e.g. Subsets), the input/output section sorts the result before printing so it matches the expected output. Java code must use `public class Main`.

To add a problem, append it to [`server/src/seed/questions.js`](server/src/seed/questions.js), add its starter code to [`server/src/seed/starterCode.js`](server/src/seed/starterCode.js) and its editorial and Python solution to [`server/src/seed/editorials.js`](server/src/seed/editorials.js), then run `npm run seed`.
