import { env } from "./config/env.js";
import app from "./app.js";

app.listen(env.port, () => {
  console.log(`ITAMS backend running on http://localhost:${env.port}`);
  console.log(`Environment: ${env.nodeEnv}`);
});
