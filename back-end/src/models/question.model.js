import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { user_model } from "./user.models.js";
import { Answer } from "./answer.model.js";

export const Question = sequelize.define(
  "Question",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

// Relación 1 a M (Uno a Muchos) con User
// Una pregunta pertenece a un usuario
Question.belongsTo(user_model, {
  foreignKey: "userId",
  as: "author",
  onDelete: "CASCADE",
});

// Relación 1 a M (Uno a Muchos) con Answer
// Una pregunta tiene muchas respuestas
Question.hasMany(Answer, {
  foreignKey: "questionId",
  as: "answers",
  onDelete: "CASCADE",
});
