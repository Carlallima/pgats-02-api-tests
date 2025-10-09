const request = require('supertest');
const {expect} = require('chai');

   describe ('Register', () => {
    describe ('POST/register', () => {
        it('Validar se o sistema permite registrar um novo usuário com dados validos e retornar 201' ,async() => {
            const resposta = await request ('http://localhost:3000')
            .post('/users/register')
            .set('Content-Type', 'application/json')
            .send ({
                 'username': 'Joao123',
                 'password': 'Senha@123',
                 'favorecidos': [ 'Maria', 'Pedro' ]            
    });


    console.log(resposta.body);
    console.log(resposta.status);
    
    // Valida status code
      expect(resposta.status).to.equal(201);

      // Valida body
      expect(resposta.body).to.have.property('username', 'Joao123'); // mesmo username enviado
      expect(resposta.body).to.have.property('favorecidos');         // campo existe
      expect(resposta.body.favorecidos).to.be.an('array');           // é um array
      expect(resposta.body.favorecidos).to.include('Maria','Pedro');         // contém Maria
      expect(resposta.body).to.not.have.property('password');        // senha não aparece


    });

    it('Deve registrar outro usuário válido e também retornar 201', async () => {
      const resposta = await request('http://localhost:3000')
        .post('/users/register')
        .set('Content-Type', 'application/json')
        .send({
          username: 'Ana456',
          password: 'Senha@456',
          favorecidos: ['Carlos', 'Luiza']
        });

      console.log(resposta.body);
      console.log(resposta.status);

      expect(resposta.status).to.equal(201);
      expect(resposta.body).to.have.property('username', 'Ana456');
      expect(resposta.body.favorecidos).to.be.an('array');
      expect(resposta.body.favorecidos).to.include('Carlos');
      expect(resposta.body.favorecidos).to.include('Luiza');
      expect(resposta.body).to.not.have.property('password');
    });
  }



)  });