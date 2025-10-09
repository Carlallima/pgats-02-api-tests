const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'http://localhost:3000'; 

describe('Listar Usuários - GET /users', () => {

  it('Deve retornar 200 e uma lista de usuários quando autenticado', async () => {
    const tokenValido = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Imp1bGlvIiwiaWF0IjoxNzU5OTc1NDk3LCJleHAiOjE3NTk5NzkwOTd9.LinSSVKb5E9dEUIrCDgi2-W9oXny76ZXsRO5nnZ3IL0`;

    const res = await request(BASE_URL)
      .get('/users')
      .set('Authorization', tokenValido)
      .set('Content-Type', 'application/json');

    console.log('status:', res.status);
    console.log('body:', res.body);

    // Validação principal
    expect(res.status).to.equal(200);

    // Verificações complementares (ajuste conforme o retorno da API)
    expect(res.body).to.be.an('array'); // Espera uma lista (array)
    if (res.body.length > 0) {
      expect(res.body[0]).to.have.property('username'); // Cada item deve ter username
    }
  });

 
  });


