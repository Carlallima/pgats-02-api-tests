
const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'http://localhost:3000'; 

describe('Transfers', () => {

  it('Deve realizar transferência com sucesso e retornar 201', async () => {
    const tokenValido = 'Bearer token-de-exemplo-que-deve-ser-substituido'; // substitua por um token válido no seu ambiente

    const body = {
      from: 'julio.lima',
      to: 'Joao123',
      value: 150.50
    };

    const res = await request(BASE_URL)
      .post('/transfers')
      .set('Content-Type', 'application/json')
      .set('Authorization', tokenValido)
      .send(body);

    console.log('status:', res.status);
    console.log('body:', res.body);

    expect(res.status).to.equal(201);
    // Verificações extras possíveis (ajuste conforme resposta real da API)
    expect(res.body).to.have.property('id').that.is.a('string'); // se a API retornar id da transferência
    expect(res.body).to.have.property('from', body.from);
    expect(res.body).to.have.property('to', body.to);
    expect(res.body).to.have.property('value', body.value);
  });

  it('Deve retornar 400 quando houver validação/negócio inválido', async () => {
    const tokenValido = ' `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Imp1bGlvIiwiaWF0IjoxNzU5OTc1NDk3LCJleHAiOjE3NTk5NzkwOTd9.LinSSVKb5E9dEUIrCDgi2-W9oXny76ZXsRO5nnZ3IL0`;';

    // Corpo inválido: valor negativo e campo "to" vazio (exemplo de violação de regra)
    const bodyInvalido = {
      from: 'julio',
      to: 'priscila',
      value: -50
    };

    const res = await request(BASE_URL)
      .post('/transfers')
      .set('Content-Type', 'application/json')
      .set('Authorization', tokenValido)
      .send(bodyInvalido);

    console.log('status:', res.status);
    console.log('body:', res.body);

    expect(res.status).to.equal(400);
  
    expect(res.body).to.have.property('message');
  });

  it('Deve retornar 401 quando token não for fornecido ou for inválido', async () => {
    const body = {
      from: 'julio',
      to: 'priscila',
      value: 10
    };

    const res = await request(BASE_URL)
      .post('/transfers')
      .set('Content-Type', 'application/json')
      // não setamos Authorization (ou poderia setar um token inválido)
      .send(body);

    console.log('status:', res.status);
    console.log('body:', res.body);

    expect(res.status).to.equal(401);
    expect(res.body).to.have.property('message');
  });

});
