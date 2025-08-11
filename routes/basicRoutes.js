const express = require('express');
const router = express.Router();
const User = require('../models/mymodels');
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// Show all employees
module.exports = function (nav) {
    router.get('/', async (req, res) => {
        const emps = await User.find();
        res.render("index", {
            title: "Register your employee",
            data: emps, // send as 'data' to match EJS
            nav
        });
    });

    // Show add form
    router.get('/form', (req, res) => {
    res.render("registration", {
        title: "form",
        nav,
        employee: null // <-- add this line
    });
});

    // Add new employee
    router.post('/add', async (req, res) => {
        const newEMP = new User(req.body);
        await newEMP.save();
        res.redirect('/basic');
    });

    // Show edit form
    router.get('/edit/:id', async (req, res) => {
    const employee = await User.findById(req.params.id);
    res.render('registration', { // <-- change 'edit' to 'registration'
        title: "Edit employee",
        employee, // pass as 'employee'
        nav
    });
});

    // Update employee (use POST for HTML forms)
    router.post('/update/:id', async (req, res) => {
        await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.redirect('/basic');
    });

    // Delete employee (use POST for HTML forms)
    router.post('/delete/:id', async (req, res) => {
        await User.findByIdAndDelete(req.params.id);
        res.redirect('/basic');
    });

    return router;
};