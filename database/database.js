const Sequelize = require('sequelize');

const connection = new Sequelize('calvisgames','root','1!2@3#4A',{
    host: 'localhost',
    dialect: 'mysql',
});

module.exports = connection;