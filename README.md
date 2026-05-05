# SONIC STUDIO RESERVE

Веб-приложение для бронирования студий звукозаписи.

## Stack

- Backend: Java 17, Spring Boot, Spring Data JPA, H2
- Frontend: React, React Router, Axios, Vite
- Containers: Docker, Docker Compose, Nginx

## Project structure

- `backend` - REST API, бизнес-логика, база данных
- `frontend` - интерфейс пользователя и работа с API
- `docker-compose.yml` - запуск backend + frontend одной командой

## Implemented roles

- Клиент: просмотр студий, создание и удаление только своих броней
- Администратор: полный доступ (CRUD студий, слотов, просмотр всех броней, создание броней для клиентов)

## Authorization

- Backend: Spring Security + JWT
- Endpoint входа: `POST /auth/login`
- Доступы:
  - `ADMIN`: все возможности
  - `CLIENT`: только студии и бронирования

Тестовые аккаунты:

- `admin@example.com / admin123`
- `client@example.com / client123`

## Entities

- `User`
- `Client`
- `Studio`
- `TimeSlot`
- `Booking`

## UML (Entities)

```mermaid
classDiagram
class User {
  Long id
  String name
  String email
  UserRole role
}

class Client {
  Long id
  String displayName
  String phone
}

class Studio {
  Long id
  String name
  String description
}

class TimeSlot {
  Long id
  LocalTime startTime
  LocalTime endTime
}

class Booking {
  Long id
  LocalDate bookingDate
  LocalDateTime createdAt
}

Client "1" --> "0..*" Booking : creates
Studio "1" --> "0..*" Booking : reserved
TimeSlot "1" --> "0..*" Booking : used by
Client "1" --> "1" User : linked
```

## ER Diagram

```mermaid
erDiagram
  USERS ||--|| CLIENTS : profile
  CLIENTS ||--o{ BOOKINGS : books
  STUDIOS ||--o{ BOOKINGS : reserved_for
  TIME_SLOTS ||--o{ BOOKINGS : contains
```

## Architecture

```mermaid
flowchart LR
  FE[Frontend React] --> BE[Backend Spring Boot]
  BE --> DB[(Database H2)]
```

**Стрелка потока:** Frontend -> Backend -> Database

## Full data flow (for defense)

"Пользователь взаимодействует с frontend (React), который отправляет HTTP-запрос на backend (Spring Boot). Backend обрабатывает запрос, проверяет бизнес-логику и работает с базой данных, после чего возвращает ответ на frontend."

## API

### Auth
- `POST /auth/login`

### Studio
- `GET /studios`
- `POST /studios`
- `PUT /studios/{id}`
- `DELETE /studios/{id}`

### TimeSlot
- `GET /timeslots`
- `POST /timeslots`
- `PUT /timeslots/{id}`
- `DELETE /timeslots/{id}`

### Booking
- `GET /bookings`
- `GET /bookings?date=YYYY-MM-DD` (фильтр по дате)
- `POST /bookings`
- `DELETE /bookings/{id}`

### Client
- `GET /clients`

## Business logic

- Проверка занятости времени перед созданием бронирования.
- Запрет двойного бронирования одного и того же `studio + timeslot + date`.
- Если слот занят, backend возвращает `409 Conflict`.
- Frontend показывает занятые слоты при выборе студии и даты (и блокирует их в списке выбора).

## Frontend pages

- `Login` - авторизация пользователя и выбор роли через аккаунт
- `Studios` - список студий и переход к бронированию
- `Create Booking` - создание брони по студии/дате/слоту
- `Bookings` - список бронирований и удаление
- `Admin Studios` - CRUD студий
- `Admin Slots` - CRUD временных слотов

## Run locally (without Docker)

### Backend

```bash
cd backend
mvn spring-boot:run
```

Backend URL: [http://localhost:8090](http://localhost:8090)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: [http://localhost:5174](http://localhost:5174)

## Run with Docker Compose

```bash
docker compose up --build
```

- Frontend: [http://localhost:5174](http://localhost:5174)
- Backend API: [http://localhost:8090](http://localhost:8090)

## Checklist

- [x] Spring Boot
- [x] REST API
- [x] База данных
- [x] 5 сущностей
- [x] CRUD
- [x] Связи
- [x] React frontend
- [x] Взаимодействие frontend <-> backend
- [x] Фильтр по дате
- [x] Отображение занятых слотов
- [x] Ошибка при занятом слоте
# reserve-studio
