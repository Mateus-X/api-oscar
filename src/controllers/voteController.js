const pool = require('../config/db');

exports.registerVote = async (req, res) => {
    const { userId, movieId, directorId, token } = req.body;

    if (!userId || !movieId || !directorId || token === undefined) {
        return res.status(400).json({ message: "Todos os campos são obrigatórios." });
    }

    try {
        // Validação de Token
        const userResult = await pool.query('SELECT token FROM users WHERE id = $1', [userId]);
        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado." });
        }

        const validToken = userResult.rows[0].token;
        if (validToken !== parseInt(token)) {
            return res.status(401).json({ message: "Token inválido." });
        }

        await pool.query(
            'INSERT INTO votes (user_id, movie_id, director_id) VALUES ($1, $2, $3)', 
            [userId, movieId, directorId]
        );

        return res.status(200).json({ message: "Voto registrado com sucesso." });

    } catch (error) {
        // Verifica se o erro foi causado pela constraint de unicidade (código 23505 no Postgres)
        if (error.code === '23505') {
            return res.status(400).json({ message: "Este usuário já registrou um voto." });
        }
        return res.status(500).json({ message: "Erro interno do servidor." });
    }
};

exports.checkVoteStatus = async (req, res) => {
    const { userId, token } = req.body;
    console.log(req.body)

    if (!userId || token === undefined) {
        return res.status(400).json({ message: "userId e token são obrigatórios." });
    }

    try {
        const userResult = await pool.query('SELECT token FROM users WHERE id = $1', [userId]);
        if (userResult.rows.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado." });
        }

        const validToken = userResult.rows[0].token;
        if (validToken !== parseInt(token)) {
            return res.status(401).json({ message: "Token inválido." });
        }

        const voteResult = await pool.query(
            'SELECT movie_id, director_id FROM votes WHERE user_id = $1',
            [userId]
        );

        if (voteResult.rows.length === 0) {
            return res.status(200).json({
                hasVoted: false,
                message: "Usuário ainda não registrou voto."
            });
        }

        const vote = voteResult.rows[0];
        return res.status(200).json({
            hasVoted: true,
            movieId: vote.movie_id,
            directorId: vote.director_id
        });
    } catch (error) {
        return res.status(500).json({ message: "Erro interno do servidor." });
    }
};