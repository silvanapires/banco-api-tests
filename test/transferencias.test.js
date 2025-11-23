const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config();
const { obterToken } = require('../helpers/autenticacao'); 
const postTransferencias = require('../fixtures/postTransferencia.json');

describe('Transferências', () => {
    let token

        beforeEach(async () => {
            token = await obterToken('julio.lima', '123456')
        })

    describe('POST /transferencias', () => {
        
        it('Deve retornar 201 quando o valor da transferência for maior que R$10,00', async () => {
            //clonar o objeto para não alterar o original
            const bodyTransferencias = {...postTransferencias};

            const resposta = await request(process.env.BASE_URL)
                            .post('/transferencias')
                            .set('Content-Type', 'application/json')
                            .set('Authorization', `Bearer ${token}`)
                            .send(bodyTransferencias);   

                            expect(resposta.status).to.equal(201);
                            
        })

        it('Deve retornar 422 quando o valor da transferência for menor que R$10,00', async () => {
            //clonar o objeto para não alterar o original
            const bodyTransferencias = {...postTransferencias};
            bodyTransferencias.valor = 5.00;
            
            const resposta = await request(process.env.BASE_URL)
                            .post('/transferencias')
                            .set('Content-Type', 'application/json')
                            .set('Authorization', `Bearer ${token}`)
                            .send(bodyTransferencias);   

                            expect(resposta.status).to.equal(422);
                            
        })
    })

    describe('GET /transferencias/{id}', () => {
        it('Deve retornar 200 e listar os registros iguais de transferência contido no banco de dados quando o id for válido.', async () => {
            const resposta = await request(process.env.BASE_URL)
                            .get('/transferencias/8')
                            .set('Authorization', `Bearer ${token}`);

                            console.log(resposta.body);
                            expect(resposta.status).to.equal(200);
                            expect(resposta.body).to.have.property('id', 8);
                            expect(resposta.body).to.have.property('conta_origem_id', 1);
                            expect(resposta.body).to.have.property('conta_destino_id', 2);
                            expect(resposta.body).to.have.property('valor', '11.00');

        })    
    })  
})