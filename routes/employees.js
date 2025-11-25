const express = require('express');
const Employee = require('../models/employee');

const router = express.Router();

router.route('/employees')
    .get(async (req, res) => {
        try {

            const employee = await Employee.findAll();
            return res.status(200).json(employee);

        } catch (error) {
            res.status(500).json(error);
        }
    })
    .post(async (req, res) => {
        try {
            
            const newEmployee = await Employee.create(req.body);
            return res.status(201).json(newEmployee);

        } catch (error) {
            res.status(500).json(error);
        }
    });

router.route('/employees/:id')
    .get(async (req, res) => {
        try {

            const employee = await Employee.findByPk(req.params.id);
            if (employee) {
                return res.status(200).json(employee);
            } else {
                return res.status(404).json({ error: `Employee with id ${req.params.id} not found` });
            }
            

        } catch (error) {
            res.status(500).json(error);
        }
    })
    .put(async (req, res) => {
        try {

            const employee = await Employee.findByPk(req.params.id);
            if (employee) {
                let updatedEmployee = await employee.update(req.body);
                return res.status(200).json(updatedEmployee);
            } else {
                return res.status(404).json({ error: `Employee with id ${req.params.id} not found` });
            }

        } catch (error) {
            res.status(500).json(error);
        }
    })
    .delete(async (req, res) => {
        try {

            const employee = await Employee.findByPk(req.params.id);
            if (employee) {
                await employee.destroy();
                return res.status(204).json();
            } else {
                return res.status(404).json({ error: `Employee with id ${req.params.id} not found` });
            }

        } catch (error) {
            res.status(500).json(error);
        }
    }); 


module.exports = router;