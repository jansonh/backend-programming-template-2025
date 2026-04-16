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


## Cara Sistem Gacha bekerja

# Step By Step

1. Endpoint Aksi Gacha

- port: `localhost:5001`
- URL: `/api/gacha/attempt`
- Method: `POST`
- Body
- copy&paste: `localhost:5001/api/gacha/attempt`
  raw -> json
  ketik:
  {
  "username": "username"
  }

2. Endpoint Cek History

- port: `localhost:5001`
- URL: `/api/gacha/history/"username"` cth: `/api/gacha/history/darren1
- Method: `GET`
- copy&paste: `localhost:5001/api/gacha/history/...`

3. Endpoint Cek Kuota / prize

- port: `localhost:5001`
- URL: `/api/gacha/quotas`
- Method: `GET`
copy&paste: `localhost:5001/api/gacha/quotas`

4. Endpoint Cek Pemenang

- port: `localhost:5001`
- URL: `/api/gacha/winners`
- Method: `GET`
- copy&paste: `localhost:5001/api/gacha/winners`
