CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    login VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    token INTEGER
);

CREATE INDEX idx_users_login ON users(login);

CREATE TABLE votes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE NOT NULL,
    movie_id INTEGER NOT NULL,
    director_id INTEGER NOT NULL,
    CONSTRAINT fk_user FOREIGN KEY(user_id) REFERENCES users(id)
);

-- Cadastro prévio de 5 usuários (2 sem uso, 1 com voto)
INSERT INTO users (login, password) VALUES 
('admin', '123456'),
('joao', '123456'),
('maria', '123456'),
('inativo1', '123456'),
('inativo2', '123456');

-- Simulando 1 usuário que já votou previamente
INSERT INTO votes (user_id, movie_id, director_id) VALUES (1, 1, 1);