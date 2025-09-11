import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";
import { user_model } from "./user.models.js";

export const UserProfile = sequelize.define(
  "User_Profile",
  {
    name: { type: DataTypes.STRING, allowNull: true },
    lastName: { type: DataTypes.STRING, allowNull: true },
    date: { type: DataTypes.DATE, allowNull: true },
    photo: { type: DataTypes.STRING, allowNull: true },
  },
  {
    timestamps: false,
  }
);

//------------------Relaciom 1a1-----------------------
user_model.hasOne(UserProfile, {
  foreignKey: "user_id",
  as: "profile",
  onDelete: "CASCADE",
});

UserProfile.belongsTo(user_model, {
  foreignKey: "user_id",
  as: "user",
  onDelete: "CASCADE",
});
