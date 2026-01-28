# 🔗 URL Shortener API

A simple and scalable URL Shortening Service built using **Node.js, Express.js, and MongoDB**.  
This API allows users to shorten long URLs, retrieve original URLs, update them, delete them, and track usage statistics.

---

## 🚀 Features

- **Create:** Generate a short URL for any long URL.
- **Retrieve:** Fetch the original URL using a short code.
- **Update:** Modify the destination URL without changing the short code.
- **Delete:** Remove existing short URLs from the database.
- **Analytics:** Track access statistics for each short URL.
- **Design:** Clean RESTful API architecture.
- **Persistence:** MongoDB storage with Mongoose schemas.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Tools:** `dotenv`, `nodemon`

---

## 📁 Project Structure

```text
url-shortener/
├── config/
│   └── db.js
├── controllers/
│   └── urlController.js
├── models/
│   └── Url.js
├── routes/
│   └── urlRoutes.js
├── utils/
│   └── generateCode.js
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md

```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/urlShortener
BASE_URL=http://localhost:5000

```

---

## ▶️ Getting Started

### 1️⃣ Install dependencies

```bash
npm install

```

### 2️⃣ Start the server

```bash
npm run dev

```

**Server runs on:** `http://localhost:5000`

---

## 📌 API Endpoints

### 🔹 Create Short URL

`POST /shorten`

```json
{
  "url": "[https://www.example.com](https://www.example.com)"
}
```

### 🔹 Retrieve Original URL

`GET /shorten/:shortCode`

_Returns the original URL and increments the access count._

### 🔹 Update Short URL

`PUT /shorten/:shortCode`

```json
{
  "url": "[https://updated-example.com](https://updated-example.com)"
}
```

### 🔹 Delete Short URL

`DELETE /shorten/:shortCode`

_Returns 204 No Content on success._

### 🔹 Get URL Statistics

`GET /shorten/:shortCode/stats`

```json
{
  "shortCode": "abc123",
  "accessCount": 10,
  "createdAt": "2026-01-28T09:30:00Z",
  "updatedAt": "2026-01-28T10:00:00Z"
}
```

---

## 🧠 Design Decisions

- **Uniqueness:** Short codes are randomly generated and verified for uniqueness before saving.
- **Immutable Links:** The short code remains constant during updates to ensure existing shared links don't break.
- **Separation of Concerns:** Analytics logic is decoupled from the core resolution logic for better performance.
- **Auditability:** Built-in MongoDB timestamps track when links were created and last modified.

---

## 🚧 Future Improvements

- [ ] **URL Redirection:** Implement `GET /:shortCode` for immediate browser redirects.
- [ ] **Custom Codes:** Allow users to define their own short codes (e.g., `bit.ly/my-link`).
- [ ] **Rate Limiting:** Protect the API from abuse.
- [ ] **Caching:** Integrate Redis for faster URL resolution.
- [ ] **Auth:** Add user accounts and private dashboard.
- [ ] **TypeScript:** Full migration for better type safety.

---

## 👤 Author

**Ankit Anand** UI / Frontend Developer transitioning into full-stack development 🚀

---

⭐ **If you like this project, give it a star on GitHub!**
