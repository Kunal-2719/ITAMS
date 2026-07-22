/*
MySQL is intentionally disabled in Phase 3.

The current application still authenticates users through:
backend/src/data/users.js

When MySQL integration begins:

1. Install mysql2.
2. Add database credentials to backend/.env.
3. Uncomment and enable the pool code below.
4. Import the pool only inside userRepository.js.
*/

// import mysql from "mysql2/promise";
// import { env } from "./env.js";
//
// const pool = mysql.createPool({
//   host: env.dbHost,
//   port: env.dbPort,
//   user: env.dbUser,
//   password: env.dbPassword,
//   database: env.dbName,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });
//
// export default pool;

export default null;
