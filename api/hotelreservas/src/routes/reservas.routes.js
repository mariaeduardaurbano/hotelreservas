const express = require("express");

const router = express.Router();

const {
  novaReserva,
  listarReservas,
  listarReservasQuarto,
  apagarReserva
} = require("../controllers/reservas.controller");

router.post("/cadastrar", novaReserva);
router.get("/listar", listarReservas);
router.get("/quarto/:quarto_id", listarReservasQuarto);
router.delete("/excluir/:id", apagarReserva);

module.exports = router;