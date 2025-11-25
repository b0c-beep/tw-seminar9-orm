const express = require('express');

const sequelize = require('./sequelize');

require('./models/employee');

const app = express();
const router = require('./routes/employees');

app.use(express.json());

app.use('/api', router);

//http://localhost:7000/
app.listen(7000, async () => {
    console.log('Server is running on port 7000');
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
});