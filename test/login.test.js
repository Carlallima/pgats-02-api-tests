const request = require('supertest');
const { expect } = require('chai');

describe('Login', () => {

  it('Deve permitir login com dados válidos e retornar 200', async () => {
    const resposta = await request('http://localhost:3000')
      .post('/users/login')
      .set('Content-Type', 'application/json')
      .send({
        username: 'julio',
        password: '123456'
      });

    console.log(resposta.status);
    console.log(resposta.body);

    expect(resposta.status).to.equal(200);
    expect(resposta.body).to.have.property('message').that.includes('Login bem-sucedido');
  });

  it('Deve retornar 400 quando o corpo da requisição estiver vazio ', async () => {
    const resposta = await request('http://localhost:3000')
      .post('/users/login')
      .set('Content-Type', 'application/json')
      .send({

      });       expect(resposta.status).to.equal(401);

    console.log(resposta.status);
    console.log(resposta.body);

    expect(resposta.status).to.equal(400);
    expect(resposta.body).to.have.property('message').that.includes('Usuário ou senha inválidos');
  });

});