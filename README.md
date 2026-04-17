# Backend Programming Template (2025)

## Development Setup

1. Fork and clone this repository to your local computer.
2. Open the project using VS Code.
3. Install the recommended VS Code extensions: `ESLint` and `Prettier`.
4. Copy and rename `.env.example` to `.env`. Open `.env` and change the database connection string.
5. Run `npm install` to install the project dependencies.
6. Run `npm run dev` to start the dev server.
7. Test the endpoints in the API client app.

## Add New API Endpoints

1. Create a new database schema in `./src/models`.
2. Create a new folder in `./src/api/components` (if needed). Remember to separate your codes to repositories, services, controllers, and routes.
3. Add the new route in `./src/api/routes.js`.
4. Test your new endpoints in the API client app.

## Test API - nabila salma anindita (535250139)

1. Run ini sekali untuk memasukkan hadiah ke gachanya `POST /api/gacha/seed`
2. Run ini unutuk roll gacha `POST /api/gacha/seed` dan
   {
   "userId": `USER_ID_KAMU`
   }
3. Run ini untuk melihat histori gachamu `GET /api/gacha/history?userId=USER_ID_KAMU`
4. Run ini untuk melihat sisa quota hadiah `GET /api/gacha/prizes`
5. Run ini untuk melihat list semua orang yang menang hadiah (namanya di block) `GET /api/gacha/winners`
