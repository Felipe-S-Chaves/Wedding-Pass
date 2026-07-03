const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/database");
const { secret, expiresIn } = require("../config/jwt");

function findUserByMail(mail) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM users WHERE mail = ?", [mail], (err, results) => {
            if (err) return reject(err);
            resolve(results[0]);
        });
    });
}

async function login(mail, password) {
    const user = await findUserByMail(mail);

    if (!user) {
        const erro = new Error("Usuário não encontrado.");
        erro.status = 401;
        throw erro;
    }

    const senhaValida = await bcrypt.compare(password, user.password);

    if (!senhaValida) {
        const erro = new Error("Senha inválida.");
        erro.status = 401;
        throw erro;
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        secret,
        { expiresIn }
    );

    return {
        token,
        role: user.role,
        full_name: user.full_name,
    };
}

function createUser({ full_name, cpf, mail, password, role }) {
    return new Promise(async (resolve, reject) => {
        try {
            const hash = await bcrypt.hash(password, 10);

            const sql = `
                INSERT INTO users (full_name, cpf, mail, password, role)
                VALUES (?, ?, ?, ?, ?)
            `;

            db.query(sql, [full_name, cpf, mail, hash, role], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        } catch (err) {
            reject(err);
        }
    });
}

module.exports = { login, createUser };