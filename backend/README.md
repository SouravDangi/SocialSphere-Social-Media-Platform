# SocialSphere API — Modular Backend

This is a modular refactor of the supplied SocialSphere backend. It keeps the original API paths, request/response shapes, MongoDB model fields, ImageKit upload flow, JWT authentication, Socket.IO message events, optional Redis feed cache, and API rate limit.

## Setup

1. Install Node.js (use a current LTS release).
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Fill in `MONGO_URI`, a random `JWT_SECRET` of at least 24 characters, and `IMAGEKIT_PRIVATE_KEY`. `REDIS_URL` is optional.
5. Run `npm run dev` or `npm start`.

## Structure

- `routes/`: API endpoint definitions
- `controllers/`: request handling and business logic
- `models/`: individual Mongoose models
- `middleware/`: JWT authentication, uploads, and error handling
- `services/`: reusable notification behavior
- `sockets/`: Socket.IO authentication and messaging
- `config/`: database, Redis, and ImageKit setup
- `utils/`: async handler and JWT helpers

## API routes

Public:
- `POST /api/register`
- `POST /api/login`

JWT-protected:
- `GET/PATCH /api/me`
- `GET /api/users`
- `POST /api/users/:id/follow`
- `POST /api/media` (`multipart/form-data`, field name `file`)
- `POST/GET /api/posts`
- `DELETE /api/posts/:id`
- `POST /api/posts/:id/like`
- `GET/POST /api/posts/:id/comments`
- `GET /api/messages/:id`
- `GET /api/notifications`
- `POST /api/notifications/read`

## Important compatibility note

The original backend was refactored from the four supplied files only. The frontend was not supplied, so frontend integration has not been verified. The project should be tested locally with your own environment variables, MongoDB, ImageKit account, and (if enabled) Redis before replacing your working backend. Keep a backup of the original files.
