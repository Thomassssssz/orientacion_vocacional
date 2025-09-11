import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { user_model } from "./user.models.js"; // Asegúrate de importar tu modelo User aquí

export const Appointment = sequelize.define("Appointment",
  {
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'canceled'),
      defaultValue: 'pending',
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true,
  }
);

// Relación 1 a M (Uno a Muchos) con User (como consejero)
// Una cita pertenece a un consejero (usuario)
Appointment.belongsTo(user_model, {
  foreignKey: "counselorId",
  as: "counselor",
  onDelete: "SET NULL", // Si el consejero es eliminado, la cita no se borra, pero se queda sin consejero
});

// Relación 1 a M (Uno a Muchos) con User (como estudiante)
// Una cita pertenece a un estudiante (usuario)
Appointment.belongsTo(user_model, {
  foreignKey: "studentId",
  as: "student",
  onDelete: "CASCADE", // Si el estudiante es eliminado, se borran sus citas
});