const pool = require('../config/db');

exports.login = async (req, res) => {
    const { login, password } = req.body;
    console.log(req.body)
    console.log(login, password)

    if (!login || !password) {
        return res.status(400).json({ message: "Login e senha são obrigatórios." });
    }

    try {
        const result = await pool.query('SELECT * FROM users WHERE login = $1 AND password = $2', [login, password]);
        
        if (result.rows.length === 0) {
            return res.status(401).json({ message: "Credenciais inválidas." });
        }

        const user = result.rows[0];
        let token = user.token;

        if (!token) {
            token = Math.floor(Math.random() * 101); // Retorna inteiro entre 0 e 100
            await pool.query('UPDATE users SET token = $1 WHERE id = $2', [token, user.id]);
        }

        return res.status(200).json({ 
            message: "Autenticação realizada com sucesso.", 
            userId: user.id,
            token: token 
        });

    } catch (error) {
        return res.status(500).json({ error: "Erro interno do servidor." });
    }
};