import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { Career } from "./career.model.js";

export const University = sequelize.define(
  "University",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    // Puedes añadir más campos como 'website', 'contact_info', etc.
  },
  {
    timestamps: false,
  }
);

// Relación M a M (Muchos a Muchos) con Career
// Una universidad imparte muchas carreras y viceversa.
University.belongsToMany(Career, {
  through: "CareerUniversity",
  foreignKey: "universityId",
  as: "careers",
});
