const model = require('../models/contacts.model');

async function getAll(req, res) {
    const contacts = await model.findAll(req.query.group);

    res.status(200).json({
        count: contacts.length,
        data: contacts
    });
}

async function getById(req, res) {
    const contact = await model.findById(req.params.id);

    if (!contact) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(200).json({ data: contact });
}

async function create(req, res) {
    const contact = await model.create(req.body);

    res.set('Location', `/api/contacts/${contact.id}`);
    res.status(201).json({ data: contact });
}

async function replace(req, res) {
    const contact = await model.update(
        req.params.id, req.body, false
    );

    if (!contact) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(200).json({ data: contact });
}

async function update(req, res) {
    const contact = await model.update(
        req.params.id, req.body, true
    );

    if (!contact) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(200).json({ data: contact });
}

async function remove(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Contact not found'
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    getAll,
    getById,
    create,
    replace,
    update,
    remove
};