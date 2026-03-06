const Sequelize = require('sequelize');
const connection = require('./database');

const game = connection.define('game',{
    id:{
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    title:{
        type: Sequelize.STRING,
        allowNull: false,
    },
    year:{
        type: Sequelize.INTEGER,
        allowNull: false,
    },
});

game.sync({force: false}).then(()=>{
    console.log("Tabela de Jogos criada!");
});

module.exports = game;