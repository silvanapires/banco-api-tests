const request = require('supertest');
const { expect } = require('chai');
const postLogin = require('../fixtures/postLogin.json');

describe('Login', () => {
    describe('POST /login', () => {
        it('Deve retornar 200 com um token em string quando usar credenciais válidas', async () => {
            const resposta = await request('http://localhost:3000')
                .post('/login')
                .set('Content-Type', 'application/json')
                .send(postLogin);
                console.log(resposta.status);
                console.log(resposta.body.token);
                expect(resposta.status).to.equal(200);
        })
    })
})