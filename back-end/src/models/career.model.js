import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { University } from "./university.model.js";

export const Career = sequelize.define("Career",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // Puedes añadir más campos como 'salary_avg', 'skills_required', etc.
  },
  {
    timestamps: false,
  }
);

// Relación M a M (Muchos a Muchos) con University
// Una carrera se imparte en muchas universidades y viceversa.
Career.belongsToMany(University, {
  through: "CareerUniversity",
  foreignKey: "careerId",
  as: "universities",
});