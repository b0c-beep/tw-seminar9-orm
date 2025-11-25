const {Sequelize} = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './sqlite/test.db'
});


sequelize.sync().then(() => {
    console.log('All models synchronized successfully!');
    
});


module.exports = sequelize;