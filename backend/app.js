const express = require("express");
const cors    = require("cors");

const categoryRoutes     = require("./src/routes/categoryRoute");
const locationRoutes     = require("./src/routes/locationRoute");
const equipmentRoutes    = require("./src/routes/equipmentRoute");
const technicianRoutes   = require("./src/routes/technicianRoute");
const serviceOrderRoutes = require("./src/routes/serviceOrderRoute");
const userRoutes         = require("./src/routes/userRoute");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    console.log("API está funcionando!");
    res.status(200).json({
        status: "OK",
        message: "API está funcionando!",
        datetime: new Date().toISOString(),
    });
});

app.use("/api/categories"    , categoryRoutes);
app.use("/api/locations"     , locationRoutes);
app.use("/api/equipments"    , equipmentRoutes);
app.use("/api/technicians"   , technicianRoutes);
app.use("/api/service-orders", serviceOrderRoutes);
app.use("/api/users"         , userRoutes);
app.use((req, res) => {
    console.warn(`Rota não encontrada: ${req.method} ${req.originalUrl}`);
    res.status(404).json({
        message: "Rota não encontrada!",
    });
});

module.exports = app;