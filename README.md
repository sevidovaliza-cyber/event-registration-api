# Laboratory Work 10 — Frontend, Backend, Database and Docker Integration

## Project Description

The Event Registration System is a web application for managing events using Spring Boot, PostgreSQL, Docker, HTML, CSS, and JavaScript.

## Technologies

- Java 21
- Spring Boot
- Spring Data JPA
- PostgreSQL 16
- Docker
- Gradle
- HTML, CSS, JavaScript

## Features

- Create, view, update, and delete events.
- Display the total number of events.
- Display event statistics by location.
- Client-side and server-side validation.
- Error handling.
- Persistent database storage using Docker Volume.

## Setup and Run

1. Start Docker Desktop.

2. Create a local `docker.local.env` file:

```env
POSTGRES_DB=event_db
POSTGRES_USER=event_user
POSTGRES_PASSWORD=your_password
```

3. Create a Docker volume:

```bash
docker volume create event_pgdata
```

4. Create and start the PostgreSQL container:

```bash
docker run -d --name event-postgres --env-file docker.local.env -p 127.0.0.1:5433:5432 -v event_pgdata:/var/lib/postgresql/data postgres:16
```

If the container already exists, use:

```bash
docker start event-postgres
```

5. Configure the application environment variables:

```env
DB_USER=event_user
DB_PASSWORD=your_password
```

6. Run the Spring Boot application using IntelliJ IDEA or the Gradle Wrapper.

7. Open the application:

http://localhost:8080/index.html

## REST API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | Get all events |
| POST | /api/events | Create an event |
| PUT | /api/events/{id} | Update an event |
| DELETE | /api/events/{id} | Delete an event |

## Testing

- CRUD operations
- PostgreSQL database records
- Data persistence after restart
- Event statistics
- Empty input validation
- Server connection error handling

## Security

Database credentials are stored locally using environment variables. The `docker.local.env` file must not be committed to GitHub.