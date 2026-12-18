const express = require("express");
const router = express.Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");
const authCtrl = require("../controllers/auth.controller");

router.post("/login", authCtrl.login);

router.get(
  "/github",
  passport.authenticate("github", { scope: ["user:email"], session: false }),
);

router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: "/auth/error",
    session: false,
  }),
  (req, res) => {
    const token = jwt.sign(
      {
        id: req.user.IdUsuarios,
        correo: req.user.Correo_Usuarios,
        tipo: req.user.Tipo_Usuarios,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true, 
      sameSite: "lax",
    });

    res.json({
      mensaje:
        "Autenticado con GitHub correctamente (token guardado en cookie temporal)",
      usuario: req.user.Correo_Usuarios,
      token,
    });
  },
);

router.get("/error", (req, res) =>
  res.status(401).json({ error: "Fallo al autenticar con GitHub" }),
);

module.exports = router;
