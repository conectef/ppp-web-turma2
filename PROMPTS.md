**Objetivo**
Criar uma Aplicação Web para api de pedidos de restaurante

**Contexto**
- A aplicação Web será baseada na API de pedidos de restaurante que está definida no Swagger file armazenado em resources/swagger.json
- Para que eu possa usar as funcionalidades, preciso fazer login como gerente.
- Para que o garçom possa consultar a lista de pedidos, ele precisa fazer login como garçom.
- Garçons apenas consultam a lista de pedidos, gerentes acessam todas as funcionalidades do sistema.
- Só quem pode encerrar os pedidos são os gerentes.
- A API estará rodando em http://localhost:3000

**Regras**
- Apenas execute o que eu te pedir, não me pergunte nada.
- Crie essa aplicação Web usando o framework express do Javascript
- Utilize HTML e CSS para o frontend, use o framework Bulma para estilização.
- Faça a aplicação web rodar na porta 4000.
- Configure mensagens de erro para quando a API retornar falhas (fora da faixa de status code 200)