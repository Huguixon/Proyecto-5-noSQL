const express = require("express");
const { connect } = require("./utils/db");

//1. Conectamos a la base de datos
connect();

const PORT = 3000;
const server = express();

//2. Middlewares
server.use(express.json());
server.use(express.urlencoded({ extended: false }));

//3. Rutas
const movieRoutes = require("./routes/movie.routes");
server.use("/movies", movieRoutes);

//4. Manejador de Errores Global
//Si en los catch usamos next(err), el error acaba aquí
server.use((error, req, res, next) => {
    return res.status(error.status || 500).json(error.message || "Unexpected error");
});

//5. Encender el servidor
server.listen(PORT, () => {
    console.log(`Server running in http://localhost:${PORT}`);
});