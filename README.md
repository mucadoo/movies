# Movies Project

A full-stack movie management application featuring an Angular frontend and a Node.js/Express backend with a PostgreSQL database.

## Project Structure

- `client/`: Angular 19 frontend application.
- `server/`: Node.js/TypeScript backend API using Sequelize ORM.
- `docker-compose.yml`: Docker orchestration for the entire stack (App + Database).

## Tech Stack

### Frontend
- **Framework**: Angular 19
- **Styling**: Bootstrap 5 & Bootstrap Icons
- **Components**: ng-bootstrap, ng-multiselect-dropdown
- **Language**: TypeScript

### Backend
- **Framework**: Express.js
- **ORM**: Sequelize & Sequelize-typescript
- **Database**: PostgreSQL
- **Validation**: Joi
- **Logging**: Winston
- **Language**: TypeScript

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Docker](https://www.docker.com/) & Docker Compose
- [Angular CLI](https://angular.io/cli) (optional, for local development)

### Environment Setup

Create a `.env` file in the root directory (and potentially in the `server` directory) with the following variables:

```env
DB_USER=your_user
DB_PASS=your_password
DB_NAME=movies_db
DB_HOST=postgres
DB_PORT=5432
APP_PORT=3000
```

### Running with Docker

The easiest way to get the project running is using Docker Compose:

```bash
docker-compose up --build
```

This will start:
1. A PostgreSQL database.
2. The Node.js API server.

### Local Development

#### Server
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run migrations:
   ```bash
   npm run migrate
   ```
4. Build and start:
   ```bash
   npm run build
   ```
   ```bash
   npm start
   ```

#### Client
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:4200/`.

## Available Scripts

### Client
- `npm start`: Runs `ng serve` (dev mode).
- `npm run build`: Builds the project for production.
- `npm test`: Runs unit tests via Karma.

### Server
- `npm run build`: Compiles TypeScript to JavaScript.
- `npm start`: Runs the compiled server from `dist/server.js`.
- `npm run migrate`: Runs Sequelize database migrations.

## License
This project is licensed under the ISC License.
