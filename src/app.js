const express = require('express');

const contactsRouter = require('./routes/contacts.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
    .get((req, res) => {
        res.status(200).json({
            name: 'Assiya Yesmagambet',
            group: 'SE-2531',
            variant: 8,
            resource: 'Contacts',
            endpoints: [
                'GET /',
                'GET /api/contacts',
                'GET /api/contacts/:id',
                'POST /api/contacts',
                'PUT /api/contacts/:id',
                'PATCH /api/contacts/:id',
                'DELETE /api/contacts/:id'
            ]
        });
    })
    .all((req, res) => {
        res.set('Allow', 'GET, HEAD');

        res.status(405).json({
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    });

app.use('/api/contacts', contactsRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;