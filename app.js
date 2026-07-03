import express from "express";
import movieRoutes from "./src/routes/movie.routes.js";
import sequelize from "./src/config/database.js";

const app = express();

app.use(express.json());

app.use("/api/movies", movieRoutes);

const PORT = 3000;

sequelize
  .sync()
  .then(() => {
    console.log("Base de datos conectada.");

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
