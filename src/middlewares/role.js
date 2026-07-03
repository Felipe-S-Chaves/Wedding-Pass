function role(papeisPermitidos) {
    return (req, res, next) => {
        if (!papeisPermitidos.includes(req.user.role)) {
            return res.status(403).json({ message: "Acesso negado" });
        }
        next();
    };
}

module.exports = role;