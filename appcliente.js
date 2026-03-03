import express from "express";
import { Clientes } from "./models/clientes.js";

const app = express();

const port = 3000;

app.use(express.json());

// ROTA DE CRIACAO
app.post("/cadastro", function (req, res) {
  const { nome, telefone, status } = req.body;

  // validar

  if (!nome || !telefone || !status) {
    return res.status(400).json({ erro: "Preencha os campos correntamente" });
  }

  Clientes.create({ nome, telefone, status }).then((clientes) => {
    res
      .status(201)
      .json({
        mensagem: "cliente cadastrado com sucesso",
        clientes,
      })

     
  }) .catch(() => {
        res.status(500).json({ erro: "Erro ao buscar clientes" });
      });
});

// ROTA DE DELETE
app.delete("/delete/:id", function (req,res) {

 Clientes.destroy({where: {id: req.params.id} })

.then((linhasAfetadas) => {
  if(linhasAfetadas === 0) {
    return res.status(400).json({ erro: "cliente nao encontrado"});
    

  }
  res.status(200).send();

 }) 

.catch(() => {

  res.status(500).json({erro: "Erro ao atualizar o cliente"});
});
});


// Rota DE ATUALIZAR

app.patch('/atualizar/:id',function(req,res){
 Clientes.update({

  nome: req.body.nome,
  telefone: req.body.telefone,
  status: req.body.status

 },

 {where: {id: req.params.id}},

)
.then(([linhasAfetadas]) => {

if(linhasAfetadas === 0) {

  return res.status(404).json({erro: "Cliente nao encontrado"})

}

  return res.status(200).json({mensagem: "Cliente atualizado com sucesso"})

})

.catch(() => {

  res.status(500).json({erro: "Erro ao atualizar o cliente"})
})

});


// ROTA DE LEITURA

app.get("/", function (req, res) {
  Clientes.findAll()

    .then((clientes) => {
      res.status(200).json(clientes);
    })

    .catch(() => {
      res.status(500).json({ erro: "Erro ao buscar clientes" });
    });
});

// escutar

app.listen(port, function () {
  console.log("Servidor rodando");
});
