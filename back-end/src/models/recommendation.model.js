import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { user_model } from "./user.models.js";
import { Career } from "./career.model.js";

export const Recommendation = sequelize.define(
  "Recommendation",
  {
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    details: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true,
  }
);

// Relación 1 a M (Uno a Muchos) con User
// Una recomendación pertenece a un usuario
Recommendation.belongsTo(user_model, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
});

// Relación 1 a M (Uno a Muchos) con Career
// Una recomendación es sobre una carrera
Recommendation.belongsTo(Career, {
  foreignKey: "careerId",
  as: "recommendedCareer",
  onDelete: "CASCADE",
});
