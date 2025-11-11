const express = require("express");
const path = require("path");

const initDb = require("./init_db");
const pessoasRoutes = require("./routes/pessoasRoutes");
const agendaRoutes = require("./routes/agendaRoutes");
const autorizacaoRotas = require("./routes/autorizacaoRoutes");
const autenticacao = require("./middleware/autenticacao");

(async () => {
  await initDb();

  const app = express();

  app.use(express.json());

  
  app.use(express.static(path.join(__dirname, "..", "public"))); 
app.get('/', (_req, res) => res.redirect('/login'));

app.get('/login', (_req, res) =>
  res.sendFile(path.join(__dirname, '..', 'public', 'login.html'))
);

app.get('/home', (_req, res) =>
  res.sendFile(path.join(__dirname, '..', 'public', 'home.html'))
);

  app.use("/", autorizacaoRotas);     
  // rotas protegidas:                     
  app.use("/pessoas", autenticacao, pessoasRoutes);       
  app.use("/agendas", autenticacao, agendaRoutes);        

  app.listen(3000, () => {
    console.log("Rodando em http://localhost:3000");
  });
})();
