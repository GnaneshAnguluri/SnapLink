# URL Shortener

A small MERN stack app that turns long links into short, shareable URLs. It stores each URL in MongoDB, redirects visitors from the short code to the original page, and shows a simple dashboard of saved links.

## Tech Stack

- MongoDB
- Express
- React
- Node.js
- nanoid

## Features

- Shorten long URLs
- Optional custom short codes
- Redirect short links to the original destination
- Track click counts
- View all saved links in a dashboard
- Copy short links to the clipboard

## Folder Structure

```text
backend/
frontend/
```

## Setup

### Backend

1. `cd backend`
2. `npm install`
3. Create a `.env` file from `.env.example`
4. Run `npm run dev`

### Frontend

1. `cd frontend`
2. `npm install`
3. Run `npm run dev`

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/shorten` | Create a short URL |
| GET | `/:shortCode` | Redirect to the original URL |
| GET | `/api/urls` | List all shortened URLs |

## Screenshots

Add screenshots here after the app is running.

## Live Demo

Add the deployed frontend and backend links here.
