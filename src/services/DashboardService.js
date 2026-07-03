const GuestService = require("./GuestService");

async function getResumo() {
    const guests = await GuestService.getAll();

    const total = guests.length;
    const confirmados = guests.filter((g) => g.check_ed === 1).length;
    const pendentes = total - confirmados;

    return { total, confirmados, pendentes };
}

module.exports = { getResumo };