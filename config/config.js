const dotenv = require("dotenv");
dotenv.config();

module.exports = {
  development: {
    url: process.env.DB_URI,
    dialect: "postgres",
  },
  test: {
    username: "root",
    password: null,
    database: "database_test",
    host: "127.0.0.1",
    dialect: "mysql",
  },
  production: {
    url: process.env.DB_URI,
    dialect: "mysql",
    dialectOptions:
      process.env.nodeEnv === "production"
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false,
            },
          }
        : {},
  },
};
