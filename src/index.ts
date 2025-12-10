import express from "express";
import cors from "cors";
import nunjucks from 'nunjucks';
import publicRoutes from '../src/routes/public';
import adminRoutes from '../src/routes/admin';
import { connectDB } from "./db/database";
import { closeDB } from "./db/database";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());


nunjucks.configure('src/views', {
    autoescape: true,
    express: app
});

connectDB().then(()=>{
  app.use(publicRoutes).use("/admin", adminRoutes)

  app.listen(PORT, () => {
    console.log(`SQLite on http://localhost:${PORT}`);
  });
}).catch((error: Error) => {
  console.error('Failed to start Database server')
})

process.on("SIGINT", async () => {
  console.log("SIGINT received. Closing database connection...");
  await closeDB();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Closing database connection...");
  await closeDB();
  process.exit(0);
});
