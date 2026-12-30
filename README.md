#  DevDeck Server

The REST API behind DevDeck. It handles accounts, cards, snippets, categories, search and AI assistance.

**[Live demo](https://devdeck-two.vercel.app)** · **[Client repository](https://github.com/Muna-Rahman/DevDeck-client)**


##  Features

- Email and password authentication with cookie sessions
- Every query is scoped to the signed-in user
- Card validation for URLs, GitHub repositories and snippet code
- Duplicate protection using request IDs, SHA-256 content hashes and unique indexes
- Full-text search with weighted ranking and partial-word matching
- Saved drag-and-drop ordering
- AI generation for code and descriptions
- Cards and snippets are removed when an account is deleted

##  Tech Stack

| Area | Technology | Version | Used for |
| --- | --- | --- | --- |
| Runtime | Node.js | 20.19+ | Server runtime |
| Language | JavaScript (ES modules) | | All source code |
| Framework | Express | 5.2.1 | REST API and routing |
| Database | MongoDB Atlas | | Data storage |
| Driver | mongodb | 7.5.0 | Queries, indexes, connection pool |
| Auth | better-auth | 1.6.23 | Accounts and sessions |
| Auth | Better Auth MongoDB adapter | 1.6.23 | Stores auth data in MongoDB |
| Middleware | cors | 2.8.6 | Allowed origins with credentials |
| Config | dotenv | 17.4.2 | Environment variables |
| Hashing | Node `crypto` | built in | SHA-256 hashes and UUIDs |
| Search | MongoDB text indexes and regex | | Resource search |
| AI | Groq API, `openai/gpt-oss-120b` | | Code and description generation |
| HTTP | Native `fetch` | built in | Calls to Groq |
| Package manager | npm | | `package-lock.json` |
| Hosting | Vercel (`@vercel/node`) | | Serverless deployment |

##  Getting Started

You need **Node.js 20.19 or newer**, a MongoDB database and, for AI features, a [Groq](https://console.groq.com) API key.

```bash
git clone https://github.com/Muna-Rahman/DevDeck-server.git
cd DevDeck-server
npm install
```

Create a `.env` file in the project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/devdeck
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3001/api/auth
GROQ_API_KEY=your_groq_api_key
PORT=3001
```

| Variable | Required | Notes |
| --- | --- | --- |
| `MONGODB_URI` | Yes | Include the database name |
| `BETTER_AUTH_SECRET` | Yes | Long random string |
| `BETTER_AUTH_URL` | In production | Public auth URL |
| `GROQ_API_KEY` | For AI only | The AI route returns 503 without it |
| `PORT` | No | Defaults to 3001 |

```bash
node index.js
```

The API runs at [http://localhost:3001](http://localhost:3001).

## 📡 API Reference

Everything under `/api`, apart from the auth routes, needs a signed-in session.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Health check |
| ALL | `/api/auth/*` | Better Auth routes |
| GET, PUT | `/api/user/settings` | Read or update font size |
| GET, POST | `/api/categories` | List or create categories |
| GET | `/api/cards` | List up to 100 cards, optional `?tag=` |
| POST | `/api/cards` | Create a card |
| PUT, DELETE | `/api/cards/:id` | Update or delete a card |
| GET | `/api/cards/bookmarks` | Bookmarked cards and snippets |
| PATCH | `/api/cards/:id/bookmark` | Toggle a bookmark |
| GET, POST | `/api/snippets` | List or create snippets |
| PATCH, DELETE | `/api/snippets/:id` | Update or delete a snippet |
| PUT | `/api/resources/reorder` | Save card order or move categories |
| GET | `/api/resources/search` | Search with `?q=` and `?limit=` |
| POST | `/api/ai/generate` | Generate code or a description |

##  Collections

| Collection | Holds |
| --- | --- |
| `user`, `session`, `account`, `verification` | Managed by Better Auth |
| `cards` | All six card types |
| `snippets` | Snippets made on the Snippets page |
| `categories` | Custom categories |

Indexes are created automatically on the first database request.

##  Project Structure

```
DevDeck-server/
├── index.js       # app setup and API routes
├── auth.js        # Better Auth config
├── db.js          # shared Mongo client and indexes
├── search.js      # search logic
├── tags.js        # tag cleanup
└── vercel.json    # deployment config
```

##  Deployment

1. Import the repository into Vercel.
2. Add the environment variables above.
3. Set `NODE_ENV=production`.
4. Add your client URL to `allowedOrigins` in `index.js` and `trustedOrigins` in `auth.js`.
5. Deploy.

##  Author

**Mahbuba Rahman Chowdhury**
[GitHub](https://github.com/Muna-Rahman) · [LinkedIn](https://linkedin.com/in/muna-rahman-chowdhury-5961a3378)
