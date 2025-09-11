import express from "express";
import dotenv from "dotenv";
import { initDB } from './src/config/database.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;



initDB().then(() => {
  app.listen(PORT, () => {
  console.log(`Servidor corriendo en ${PORT}`);
  });
});

