const DashboardService = require("../services/DashboardService");

async function getResumo(req, res) {
    try {
        const resumo = await DashboardService.getResumo();
        res.status(200).json(resumo);
    } catch (err) {
        console.error("Erro ao gerar dashboard:", err);
        res.status(500).json({ message: "Erro no servidor" });
    }
}

module.exports = { getResumo };