
import { vehiculosModel } from "../models/vehiculos.model.js";

export const getVehiculos = async (req, res) => {
  
  try {
    const results = await vehiculosModel.findAll();
    res.json({ results });
   
  } catch (error) {
    res.status(500).json({
        
      error: "error al listar los vehiculos",
    });
    
  
  }
};

export const getVehiculoById = async (req, res) => {

  try {
    const results = await vehiculosModel.findById(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al buscar los vehiculos",
    });
  }
};

export const CreateVehiculo = async (req, res) => {

  const data = {
    placa_vehiculo: req.body.placa_vehiculo,
    descripocion_vehiculo: req.body.descripocion_vehiculo,
    cilindraje_vehiculo: req.body.cilindraje_vehiculo,
    marca_vehiculo: req.body.marca_vehiculo,
    modelo_vehiculo: req.body.modelo_vehiculo,
    fotografia_vehiculo: req.body.fotografia_vehiculo,
    observaciones: req.body.observaciones,
  };
  try {
    const results = await vehiculosModel.create(data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al Agregar los vehiculos",
    });
  }
};

export const deleteVehiculo = async (req, res) => {
  try {
    const results = await vehiculosModel.delete(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error al borrar los vehiculos",
    });
  }
};
export const UpdateVehiculo = async (req, res) => {

  const data = {
    placa_vehiculo: req.body.placa_vehiculo,
    descripocion_vehiculo: req.body.descripocion_vehiculo,
    cilindraje_vehiculo: req.body.cilindraje_vehiculo,
    marca_vehiculo: req.body.marca_vehiculo,
    modelo_vehiculo: req.body.modelo_vehiculo,
    fotografia_vehiculo: req.body.fotografia_vehiculo,
    observaciones: req.body.observaciones,
    
  };
  try {
    const results = await vehiculosModel.update(req.params.id, data);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "error en la actualizacion los vehiculos",
    });
  }
};
