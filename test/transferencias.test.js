const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config();

describe('Transferências', () => {
    describe('POST /transferencias', () => {
        it('Deve retornar 201 quando o valor da transferência for maior que R$10,00', async () => {
            const respostaLogin = await request(process.env.BASE_URL)
                            .post('/login')
                            .set('Content-Type', 'application/json')
                            .send({ 
                                'username': 'julio.lima', 
                                'senha': '123456'
                            })

            const token = respostaLogin.body.token;


            const resposta = await request(process.env.BASE_URL)
                            .post('/transferencias')
                            .set('Content-Type', 'application/json')
                            .set('Authorization', `Bearer ${token}`)
                            .send({ 
                                'contaOrigem': 1,
                                'contaDestino': 2,
                                'valor': 11,
                                'token': ""
                            })
                            console.log(resposta.body);
                            expect(resposta.status).to.equal(201);
        })
    })
})