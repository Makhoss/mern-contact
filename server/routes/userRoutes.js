import express from "express";
import User from "../models/user.js";

const router = express.Router();

/**
 * 🧩 ROUTE GET — récupérer tous les utilisateurs
 * URL : /api/users
 */
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * ➕ ROUTE POST — ajouter un utilisateur
 * URL : /api/users
 */
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * ✏️ ROUTE PUT — modifier un utilisateur par ID
 * URL : /api/users/:id
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // renvoie la version mise à jour
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * ❌ ROUTE DELETE — supprimer un utilisateur par ID
 * URL : /api/users/:id
 */
router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
