const GuestService = require("../services/GuestService");

const CAPACIDADE_MAXIMA = 10;

async function getAll(req, res) {
    try {
        const guests = await GuestService.getAll();
        res.status(200).json(guests);
    } catch (err) {
        console.error("Erro ao buscar convidados:", err);
        res.status(500).json({ message: "Erro no servidor" });
    }
}

async function getById(req, res) {
    const { id } = req.params;

    try {
        const guest = await GuestService.getById(id);

        if (!guest) {
            return res.status(404).json({ message: "Convidado não encontrado" });
        }

        res.status(200).json(guest);
    } catch (err) {
        console.error("Erro ao buscar convidado:", err);
        res.status(500).json({ message: "Erro no servidor" });
    }
}

async function create(req, res) {
    const { first_name, last_name, mail, phone, table_number, check_ed } = req.body;

    if (!first_name || !last_name || !table_number) {
        return res.status(400).json({ message: "Nome, sobrenome e mesa são obrigatórios." });
    }

    try {
        const total = await GuestService.countByTable(table_number);

        if (total >= CAPACIDADE_MAXIMA) {
            return res.status(400).json({
                message: `A mesa ${table_number} já está cheia (máximo de ${CAPACIDADE_MAXIMA} convidados).`
            });
        }

        await GuestService.create({ first_name, last_name, mail, phone, table_number, check_ed });
        res.status(201).json({ message: "Convidado adicionado com sucesso." });
    } catch (err) {
        console.error("Erro ao adicionar convidado:", err);
        res.status(500).json({ message: "Erro no servidor." });
    }
}

async function update(req, res) {
    const { id } = req.params;
    const { first_name, last_name, mail, phone, table_number, check_ed } = req.body;

    if (!first_name || !last_name || !table_number) {
        return res.status(400).json({ message: "Nome, sobrenome e mesa são obrigatórios." });
    }

    try {
        const total = await GuestService.countByTable(table_number, id);

        if (total >= CAPACIDADE_MAXIMA) {
            return res.status(400).json({
                message: `A mesa ${table_number} já está cheia (máximo de ${CAPACIDADE_MAXIMA} convidados).`
            });
        }

        const result = await GuestService.update(id, { first_name, last_name, mail, phone, table_number, check_ed });

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Convidado não encontrado." });
        }

        res.status(200).json({ message: "Informações atualizadas com sucesso." });
    } catch (err) {
        console.error("Erro ao atualizar convidado:", err);
        res.status(500).json({ message: "Erro no servidor." });
    }
}

async function remove(req, res) {
    const { id } = req.params;

    try {
        const result = await GuestService.remove(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Convidado não encontrado" });
        }

        res.status(200).json({ message: "Convidado deletado com sucesso" });
    } catch (err) {
        console.error("Erro ao deletar convidado:", err);
        res.status(500).json({ message: "Erro no servidor" });
    }
}

async function checkin(req, res) {
    const { id } = req.params;

    try {
        const guest = await GuestService.getById(id);

        if (!guest) {
            return res.status(404).json({ message: "Convidado não encontrado" });
        }

        if (guest.check_ed === 1) {
            return res.status(409).json({ message: "Check-in já realizado" });
        }

        await GuestService.checkin(id);
        res.status(200).json({ message: "Check-in realizado com sucesso" });
    } catch (err) {
        console.error("Erro ao realizar check-in:", err);
        res.status(500).json({ message: "Erro ao realizar check-in" });
    }
}

async function checkout(req, res) {
    const { id } = req.params;

    try {
        const guest = await GuestService.getById(id);

        if (!guest) {
            return res.status(404).json({ message: "Convidado não encontrado" });
        }

        if (guest.check_ed === 0) {
            return res.status(409).json({ message: "Convidado ainda não realizou check-in" });
        }

        await GuestService.checkout(id);
        res.status(200).json({ message: "Check-in revertido com sucesso" });
    } catch (err) {
        console.error("Erro ao reverter check-in:", err);
        res.status(500).json({ message: "Erro ao reverter check-in" });
    }
}

module.exports = { getAll, getById, create, update, remove, checkin, checkout };