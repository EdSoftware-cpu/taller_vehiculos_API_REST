import { db  } from "./conexionBD.js";

export const vehiculosModel = {
 
  findAll: async () => {
    const sql = "SELECT * FROM vehiculos ORDER BY marca_vehiculo";

   
    const [rows] = await db.query(sql);

    return rows;
  },
  
  findById: async (id) => {
    const sql = "SELECT * FROM vehiculos WHERE id_vehiculos=?";
    
    const [rows] = await db.query(sql, [id]);

    return rows;
  },
 
  delete: async (id) => {
    const sql = "DELETE  FROM vehiculos WHERE id_vehiculos=?";
   
    const [rows] = await db.query(sql, [id]);

    return rows;
  },
  create: async (data,id) => {
    const sql = "INSERT INTO vehiculos SET ?";
    
    const [rows] = await db.query(sql, [data]);

    return rows;
  },
  update: async (id, data) => {
    const sql = "UPDATE vehiculos SET ? WHERE id_vehiculos=?";
    

    const [rows] = await db.query(sql, [data, id]);

    return rows;
  },
};
