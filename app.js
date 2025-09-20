const express = require ("express");
const app = express ()
const PORT = 3000 || 8081 || 8080;





const fs = require("fs");

app.get("/produtos",(req , res)=>{
    try {
         // lendo o arquivo JSON
        const data =fs.readFileSync("./produtos.json" , "utf-8");

        console.log(data);

        //transformando o JSON em objeto JS
        let produtos = JSON.parse(data);


        const {nomeProduto, precoMin, precoMax} = req.query;


        if (nomeProduto) {
            produtos = produtos.filter(produto=>
                
                produto.nome.toLowerCase()
                .include(nomeProduto.toLowerCase())
            );
        }
        if (precoMax){
            precos = precos.filter(preco=>
            precoMax.nome.toLowerCase()
            .include (precoMax.toLocaleLowerCase())
            )
        }
        if (precoMin){
             precos = precos.filter(preco=>
            precoMin.nome.toLowerCase()
            .include (precoMin.toLocaleLowerCase())
            )

        }
        res.status(200).json(produtos);

    } catch (error) {
        console.error (" Erro ao ler arquivo JSON " , error);
        res.status(500).json ({ message: "Erro interno no servidor"});
        
    }
});

app.listen (PORT , ()=>{
    console.log(`servidor rodando na porta https:\\localhost:${PORT}`);
});