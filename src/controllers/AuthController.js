const AuthService = require("../services/AuthService");

async function login(req, res) {
    const { mail, password } = req.body;

    if (!mail || !password) {
        return res.status(400).json({ message: "Email e senha são obrigatórios." });
    }

    try {
        const resultado = await AuthService.login(mail, password);
        res.status(200).json(resultado);
    } catch (err) {
        res.status(err.status || 500).json({ message: err.message || "Erro no servidor." });
    }
}

async function register(req, res) {
    const { full_name, cpf, mail, password, role } = req.body;

    if (!full_name || !cpf || !mail || !password) {
        return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }

    try {
        await AuthService.createUser({ full_name, cpf, mail, password, role });
        res.status(201).json({ message: "Usuário cadastrado com sucesso." });
    } catch (err) {
        console.error("Erro ao cadastrar usuário:", err);
        res.status(500).json({ message: "Erro ao cadastrar usuário." });
    }
}

module.exports = { login, register };