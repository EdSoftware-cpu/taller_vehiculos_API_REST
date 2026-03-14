import express, {json} from "express";
import cors from "cors";
import vehiculosRutas from "./src/routes/vehiculos.route.js";

const app = express();

app.use(express.json());
app.use(cors());
const port = 3000;

app.use("/api", vehiculosRutas);

export default app;