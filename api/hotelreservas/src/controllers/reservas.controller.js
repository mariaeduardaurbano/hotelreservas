const prisma = require("../data/prisma");

const novaReserva = async (req, res) => {
  try {
    const reserva = req.body;

    const newReserva = await prisma.reserva.create({
      data: {
        hospede: reserva.hospede,
        data_entrada: new Date(reserva.data_entrada),
        data_saida: new Date(reserva.data_saida),
        quarto_id: reserva.quarto_id
      }
    });

    res.status(201).json(newReserva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao cadastrar reserva." });
  }
};

const listarReservas = async (req, res) => {
  try {
    const reservas = await prisma.reserva.findMany({
      include: {
        quarto: true
      }
    });

    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar reservas." });
  }
};

const listarReservasQuarto = async (req, res) => {
  try {
    const { quarto_id } = req.params;

    const reservas = await prisma.reserva.findMany({
      where: {
        quarto_id: Number(quarto_id)
      }
    });

    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao listar reservas." });
  }
};

const apagarReserva = async (req, res) => {
  try {
    const { id } = req.params;

    const reserva = await prisma.reserva.delete({
      where: {
        id: Number(id)
      }
    });

    res.json(reserva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao excluir reserva." });
  }
};

module.exports = {
  novaReserva,
  listarReservas,
  listarReservasQuarto,
  apagarReserva
};