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

app.use("/api/category"     , categoryRoutes);
app.use("/api/location"     , locationRoutes);
app.use("/api/equipment"    , equipmentRoutes);
app.use("/api/technician"   , technicianRoutes);
app.use("/api/service-order", serviceOrderRoutes);
app.use("/api/user"         , userRoutes);
app.use((req, res) => {
    console.warn(`Rota não encontrada: ${req.method} ${req.originalUrl}`);
    res.status(404).json({
        message: "Rota não encontrada!",
    });
});

module.exports = app;