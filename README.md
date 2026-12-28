# SocialSphere
A MERN social network learning project. Node.js 20+ recommended. This is an initial implementation, not a production-ready service.

## Setup (Windows PowerShell)
1. Install Node.js and MongoDB Community, or install Docker Desktop and run `docker compose up -d` in this folder to start MongoDB and Redis.
2. Open a terminal in `backend`. Run `npm install`, then `Copy-Item .env.example .env`. Edit `.env`: set a random JWT secret (at least 24 characters), MongoDB URI, and optionally ImageKit private key (`IMAGEKIT_PRIVATE_KEY`) and Redis URL (`redis://127.0.0.1:6379`). Run `npm run dev`.
3. Open another terminal in `frontend`. Run `npm install` and `npm run dev`. Open http://localhost:5173.
4. Register two accounts in separate browser sessions. Text posts work without ImageKit. For media use an HTTPS media URL or configure ImageKit uploads.

## Implemented
Registration/login with hashed passwords, bearer JWT, profile bio, user discovery, follow/unfollow, posts, likes, comments, author-only deletion, chronological cursor feed, following filter, video reels, expiring stories, persisted private Socket.IO messages, notifications, optional short-lived Redis feed cache, basic API rate limiting, Docker Compose for local database services.

## Architecture
React -> REST/Socket.IO -> Express -> Mongoose/MongoDB. Optional Redis caches feed responses for 10 seconds (updates can be temporarily stale). ImageKit stores media. The frontend keeps access tokens in sessionStorage for this learning implementation.

## Manual smoke test
Register two users; login; create a text post; follow the author; like/comment from the other account; check notifications; send a message and reload chat; verify a non-author cannot delete a post; upload a reel with configured ImageKit; verify story expiry after 24 hours; check pagination. Run `npm run build` in frontend to verify bundling.

## Known limitations / next steps
Dependencies and integration tests have not been run in the generation environment. Add automated tests, refresh-token rotation, stronger request validation, upload content verification and moderation, per-user socket rate limits, message pagination and delivery/read receipts, profile photos, story viewers, feed ranking, cache invalidation, background jobs, accessibility review and full application containerization before calling this production-ready. The local Compose file starts only MongoDB and Redis. No performance claims have been measured. Do not expose local database ports publicly. Use HTTPS and a managed authenticated database in deployment.

## ImageKit setup
Create an ImageKit account, open the developer/API keys section, and copy the private key into backend/.env. Never expose this key to the frontend. The server uses ImageKit's multipart upload REST API with HTTP Basic authentication via Node's built-in fetch, FormData and Blob (no extra SDK needed). Uploads go to /socialsphere and are limited to 30 MB by the application; provider limits may also apply. The upload response supplies the delivery URL and file ID. Public key and URL endpoint are not required for this server-side upload flow.

Media is not automatically removed from ImageKit when posts are deleted or stories expire; implement authorized cleanup before public deployment. Profile photo and chat attachment uploads are not implemented. ImageKit live uploads have not been tested with real credentials.
