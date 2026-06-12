const prisma = require("../data/prisma");

const novoQuarto = async (req, res) => {
  try {
    const quarto = req.body;

    const newQuarto = await prisma.quarto.create({
      data: quarto
    });

    res.status(201).json(newQuarto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao cadastrar quarto." });
  }
};

const listarQuartos = async (req, res) => {
  try {
    const quartos = await prisma.quarto.findMany();

    res.status(200).json(quartos);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar quartos." });
  }
};

const buscarQuarto = async (req, res) => {
  try {
    const { id } = req.params;

    const quarto = await prisma.quarto.findUnique({
      where: {
        id: Number(id)
      }
    });

    res.status(200).json(quarto);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar quarto." });
  }
};

const apagarQuarto = async (req, res) => {
  try {
    const { id } = req.params;

    const quarto = await prisma.quarto.delete({
      where: {
        id: Number(id)
      }
    });

    res.json(quarto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao excluir quarto." });
  }
};

const atualizarQuarto = async (req, res) => {
  try {
    const { id } = req.params;
    const dados = req.body;

    const quarto = await prisma.quarto.update({
      where: {
        id: Number(id)
      },
      data: dados
    });

    res.status(200).json(quarto);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao atualizar quarto." });
  }
};

module.exports = {
  novoQuarto,
  listarQuartos,
  buscarQuarto,
  apagarQuarto,
  atualizarQuarto
};