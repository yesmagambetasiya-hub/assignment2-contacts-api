const express = require('express');
const controller = require('../controllers/contacts.controller');
const validate = require('../middleware/validate');

const router = express.Router();

function methodNotAllowed(methods) {
    return (req, res) => {
        res.set('Allow', methods.join(', '));

        res.status(405).json({
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    };
}

router.route('/')
    .get(controller.getAll)
    .post(validate(false), controller.create)
    .all(methodNotAllowed(['GET', 'HEAD', 'POST']));

router.route('/:id')
    .get(controller.getById)
    .put(validate(false), controller.replace)
    .patch(validate(true), controller.update)
    .delete(controller.remove)
    .all(methodNotAllowed(['GET', 'HEAD', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;