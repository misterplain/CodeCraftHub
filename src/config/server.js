/**
 * config/server.js
 * Exposes PORT for the app. dotenv is loaded in app.js (entrypoint).
 */

const PORT = process.env.PORT || 5000;
module.exports = PORT;