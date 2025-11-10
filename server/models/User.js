import mongoose from "mongoose";

// 🔹 Schéma d'un utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // obligatoire
  },
  email: {
    type: String,
    required: true,
    unique: true, // chaque email doit être unique
  },
  age: {
    type: Number,
    default: 18,
  },
  favoriteFoods: {
    type: [String], // tableau de chaînes
    default: [],
  }
});

// 🔹 Création du modèle à partir du schéma
const User = mongoose.model("User", userSchema);

export default User;
