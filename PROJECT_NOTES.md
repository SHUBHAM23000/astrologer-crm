# Project Notes

## Tech Stack

- React frontend with Vite for fast iteration and a modern dashboard UI
- Spring Boot REST API with JWT authentication and MySQL persistence
- Axios for client-side API integration
- Postman collection for manual API testing

## Architecture

- Frontend uses a protected route layout with JWT stored in localStorage
- Backend exposes REST endpoints for auth, astrologers, appointments, and dashboard stats
- Spring Security protects non-auth endpoints with a stateless JWT filter
- Database entities are normalized around users, astrologers, and appointments

## Assumptions

- Admin users manage the system; public user-facing booking flows were out of scope for the MVP
- A default seeded admin account is acceptable for demo and grading purposes
- MySQL runs locally on port 3306 unless overridden through environment variables

## Future Improvements

- Add role-based access control for multiple staff roles
- Add pagination, sorting, and richer filtering
- Add appointment calendar views and reminders
- Add file upload support for astrologer profile images
- Add automated unit and integration tests
- Add Dockerfiles for backend and frontend deployment