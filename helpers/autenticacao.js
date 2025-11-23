const request = require('supertest');
const { obterToken } = require('../helpers/autenticacao');

const obterToken = async (usuario, senha) => {
    const respostaLogin = await request(process.env.BASE_URL)
        .post('/login')
        .set('Content-Type', 'application/json')
        .send({ 
            'username': usuario, 
            'senha': senha
        })

        return respostaLogin.body.token;
};

module.exports = {
    obterToken
};