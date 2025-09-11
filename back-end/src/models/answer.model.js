import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { user_model } from "./user.models.js";
import { Question } from "./question.model.js";

export const Answer = sequelize.define("Answer",
  {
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
// Una respuesta pertenece a un usuario
Answer.belongsTo(user_model, {
  foreignKey: "userId",
  as: "author",
  onDelete: "CASCADE",
});

// Relación 1 a M (Uno a Muchos) con Question
// Una respuesta pertenece a una pregunta
Answer.belongsTo(Question, {
  foreignKey: "questionId",
  as: "question",
  onDelete: "CASCADE",
});