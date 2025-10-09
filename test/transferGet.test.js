
const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'http://localhost:3000'; // ajuste se necessário

describe('Listar Transferências - GET /transfers', () => {

  it('Deve retornar 200 e uma lista de transferências quando autenticado', async () => {
    const tokenValido =  `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Imp1bGlvIiwiaWF0IjoxNzU5OTc1NDk3LCJleHAiOjE3NTk5NzkwOTd9.LinSSVKb5E9dEUIrCDgi2-W9oXny76ZXsRO5nnZ3IL0`;
    const res = await request(BASE_URL)
      .get('/transfers')
      .set('Authorization', tokenValido)
      .set('Content-Type', 'application/json');

    console.log('status:', res.status);
    console.log('body:', res.body);

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array'); // Deve retornar uma lista de transferências

    if (res.body.length > 0) {
      expect(res.body[0]).to.have.property('from');   // Conta de origem
      expect(res.body[0]).to.have.property('to');     // Conta de destino
      expect(res.body[0]).to.have.property('value');  // Valor da transferência
    }
  });

  it('Deve retornar 401 quando o token não for fornecido ou for inválido', async () => {
    const res = await request(BASE_URL)
      .get('/transfers')
      .set('Content-Type', 'application/json');
      

    console.log('status:', res.status);
    console.log('body:', res.body);

    expect(res.status).to.equal(401);
    expect(res.body).to.have.property('message');
  });

});
