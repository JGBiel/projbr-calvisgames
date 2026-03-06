const express = require("express");
const app = express();
const bodyParser = require('body-parser');
const connection = require('./database/database');
const gameModel = require('./database/games'); 


app.set('view engine','ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());

//Banco de dados
connection.
    authenticate().
    then(()=>{
        console.log("Conectado ao banco de dados!");
    }).
    catch((msgErro)=>{
        console.log(msgErro);
    });


    app.get("/index",function(req,res){
        res.render('index');
    });

    app.get("/jogos",function(req,res){
        res.render('jogos');
    });

    app.post('/saveJogos', (req, res) => {
        const title = req.body.title;
        const year = req.body.year;
    
        gameModel.create({
            title,
            year
        }).then(() => {
            res.redirect('/index');
        }).catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Erro ao adicionar o jogo.' });
        });
    }); 

    app.get('/listar', (req, res) => {
        
        gameModel.findAll().then(games => {
            res.render('listar', { games });

        }).catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Erro ao listar os jogos.' });
        });
    });
    

    app.delete('/game/:id', (req, res) => {
        const id = req.params.id;
    
        gameModel.destroy({
            where: {
                id:id
            }
        }).then(() => {
            res.json({ message: 'Jogo deletado com sucesso!' });
            res.redirect('/index');
            
        }).catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Erro ao deletar o jogo.' });
        });
    });

app.listen(8181,(erro)=>{
    if(erro){
        console.log("Erro!");
    }
    else{
        console.log("Servidor iniciado!");
    }
});