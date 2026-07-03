const db = require("../config/database");

function getAll() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM guests", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

function getById(id) {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM guests WHERE id = ?", [id], (err, results) => {
            if (err) return reject(err);
            resolve(results[0]);
        });
    });
}

function countByTable(table_number, excludeId = null) {
    return new Promise((resolve, reject) => {
        let sql = "SELECT COUNT(*) AS total FROM guests WHERE table_number = ?";
        const params = [table_number];

        if (excludeId) {
            sql += " AND id <> ?";
            params.push(excludeId);
        }

        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            resolve(results[0].total);
        });
    });
}

function create({ first_name, last_name, mail, phone, table_number, check_ed }) {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO guests (first_name, last_name, mail, phone, table_number, check_ed)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const valores = [first_name, last_name, mail, phone, table_number, check_ed || 0];

        db.query(sql, valores, (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

function update(id, { first_name, last_name, mail, phone, table_number, check_ed }) {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE guests
            SET first_name = ?, last_name = ?, mail = ?, phone = ?, table_number = ?, check_ed = ?
            WHERE id = ?
        `;
        const valores = [first_name, last_name, mail, phone, table_number, check_ed || 0, id];

        db.query(sql, valores, (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

function remove(id) {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM guests WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

function checkin(id) {
    return new Promise((resolve, reject) => {
        db.query("UPDATE guests SET check_ed = 1 WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

function checkout(id) {
    return new Promise((resolve, reject) => {
        db.query("UPDATE guests SET check_ed = 0 WHERE id = ?", [id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
}

module.exports = { getAll, getById, countByTable, create, update, remove, checkin, checkout };