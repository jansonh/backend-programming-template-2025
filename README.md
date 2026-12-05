# Cocktail API (UTS Backend 2025)

REST API koktail (terinspirasi [TheCocktailDB](https://www.thecocktaildb.com/api.php)) dengan Node.js, Express, dan MongoDB.

- Dokumentasi lengkap: [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md)
- Koleksi Postman: [docs/Cocktail_API.postman_collection.json](docs/Cocktail_API.postman_collection.json)


## Development Setup

1. Fork and clone this repository to your local computer.
2. Open the project using VS Code.
3. Install the recommended VS Code extensions: `ESLint` and `Prettier`.
4. Copy and rename `.env.example` to `.env`. Open `.env` and change the database connection string.
5. Run `npm install` to install the project dependencies.
6. Run `npm run seed` to load sample data (20 cocktails, 30 ingredients). Only runs on a localhost database; add `--reset` to wipe old data first.
7. Run `npm run dev` to start the dev server.
8. Import the Postman collection from `docs/` and click **Run collection**.

## Add New API Endpoints

1. Create a new database schema in `./src/models`.
2. Create a new folder in `./src/api/components` (if needed). Remember to separate your codes to repositories, services, controllers, and routes.
3. Add the new route in `./src/api/routes.js`.
4. Test your new endpoints in the API client app.
