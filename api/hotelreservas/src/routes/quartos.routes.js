const express = require("express");

const router = express.Router();

const {
  novoQuarto,
  listarQuartos,
  buscarQuarto,
  apagarQuarto,
  atualizarQuarto
} = require("../controllers/quartos.controller");

router.post("/cadastrar", novoQuarto);
router.get("/listar", listarQuartos);
router.get("/buscar/:id", buscarQuarto);
router.delete("/excluir/:id", apagarQuarto);
router.put("/atualizar/:id", atualizarQuarto);

module.exports = router;