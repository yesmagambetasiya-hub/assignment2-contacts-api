const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Assiya Yesmagambet',
        group: 'SE-2531',
        variant: 8,
        resource: 'Contacts'
    });
});

module.exports = app;