import { Router } from "express";

import * as vehiculosCtr from "../controllers/vehiculos.controller.js";

const router = Router();

router.get("/vehiculos/listartodos", vehiculosCtr.getVehiculos);
router.get("/vehiculos/listarunoporid/:id", vehiculosCtr.getVehiculoById);
router.post("/vehiculos/agregarvehiculo", vehiculosCtr.CreateVehiculo);
router.delete("/vehiculos/borrarvehiculo/:id", vehiculosCtr.deleteVehiculo);
router.put("/vehiculos/editarvehiculo/:id", vehiculosCtr.UpdateVehiculo);

export default router;