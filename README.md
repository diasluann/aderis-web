# Aderis - Aplicação WEB

Doutores (nutricionista, personal trainer, psiquiatra...) criam planos para os seus pacientes.
O paciente vê os planos que cada doutor fez para ele.

- `back_end/` - API em Node.js + Express + MySQL (rotas, controllers e models)
- `front_end/` - páginas em HTML, CSS, JavaScript e Bootstrap

## Como rodar

### 1. Banco de dados (XAMPP)

1. Abrir o XAMPP e dar **Start** no **MySQL** (e no Apache, para usar o phpMyAdmin).
2. Abrir `http://localhost/phpmyadmin`, aba **SQL** (ou **Importar**).
3. Executar o arquivo `back_end/database/aderis.sql`.

Ele cria o banco `aderis_db` com as tabelas e os dados de teste. Rodar de novo volta tudo para os dados de teste.

Se o MySQL tiver senha, colocar em `back_end/.env` (`DB_PASSWORD=`).

### 2. Back-end

```
cd back_end
npm install
npm start
```

Quando aparecer `Servidor em http://localhost:3000`, está ligado. Deixar o terminal aberto.

### 3. Front-end

Abrir `front_end/views/index.html` no navegador (pode ser com o Live Server do VS Code ou direto pelo arquivo).

## Contas de teste

Senha de todos: `123`

| Email | Tipo | Vínculos |
|---|---|---|
| luan@email.com | doutor (Nutricionista) | João, Neymar |
| cauan@email.com | doutor (Personal Trainer) | João, Neymar, Luiz |
| marina@email.com | doutor (Psiquiatra) | João, Ana, Luiz |
| joao@email.com | paciente | Luan, Cauan, Marina |
| neymar@email.com | paciente | Luan, Cauan |
| ana@email.com | paciente | Marina |
| luiz@email.com | paciente | Cauan, Marina |

## Regra do vínculo

- Tabela `vinculos`: liga um doutor a um paciente (muitos para muitos).
- Cada plano guarda `doutorId` (quem fez) e `pacienteId` (para quem).
- A lista de planos sempre filtra pelos dois: `GET /planos?doutorId=1&pacienteId=4`.
  Então o Luan só vê os planos que ele fez para o João, e não os do Cauan.
- Sem vínculo, a API responde **403**.
- Para abrir, editar ou excluir um plano, o `doutorId` enviado tem que ser o de quem criou (senão **403**).

## Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| POST | /login | entra com email e senha |
| GET | /doutores/:id/pacientes | pacientes do doutor |
| GET | /pacientes/:id/doutores | doutores do paciente |
| GET | /planos?doutorId=&pacienteId= | planos desse doutor para esse paciente |
| GET | /planos/:id?doutorId= | um plano (só o dono) |
| POST | /planos | cria plano `{ doutorId, pacienteId, titulo, itens: ["Refeição 1", "Refeição 2"] }` |
| PUT | /planos/:id | edita plano `{ doutorId, titulo, itens }` |
| DELETE | /planos/:id?doutorId= | exclui plano (só o dono) |
| PUT | /planos/:id/itens/:itemId | paciente marca/desmarca item `{ pacienteId, feito: 0 ou 1 }` |

## Itens e progresso

- Cada plano tem itens (tabela `itens`, coluna `feito` 0 ou 1).
- O doutor escreve os itens um por linha ao criar/editar o plano.
- O paciente marca o que já fez; o doutor vê os mesmos itens marcados e a barra "2 de 3 feitos".
- Só o paciente dono do plano pode marcar (senão **403**).
- Ao editar, item com o mesmo texto continua marcado; item com texto novo começa desmarcado.
