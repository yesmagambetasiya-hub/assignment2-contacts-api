const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const filePath = path.join(__dirname, '../../data/contacts.json');

async function readAll() {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }
        throw error;
    }
}

async function writeAll(contacts) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(contacts, null, 2));
}

function selectFields(data) {
    const result = {};

    for (const key of ['name', 'email', 'phone', 'group']) {
        if (Object.hasOwn(data, key)) {
            result[key] = data[key];
        }
    }

    return result;
}

function validateContact(data, partial = false) {
    const errors = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return ['Body must be a JSON object'];
    }

    if (!partial || 'name' in data) {
        if (typeof data.name !== 'string' || !data.name.trim()) {
            errors.push('name must be a non-empty string');
        }
    }

    if (!partial || 'email' in data) {
        if (typeof data.email !== 'string' || !data.email.includes('@')) {
            errors.push('email must contain @');
        }
    }

    if ('phone' in data && typeof data.phone !== 'string') {
        errors.push('phone must be a string');
    }

    if ('group' in data) {
        if (!['family', 'friends', 'work'].includes(data.group)) {
            errors.push('group must be family, friends or work');
        }
    }

    return errors;
}

async function findAll(group) {
    const contacts = await readAll();

    if (group !== undefined) {
        return contacts.filter(contact =>
            contact.group?.toLowerCase() === String(group).toLowerCase()
        );
    }

    return contacts;
}

async function findById(id) {
    const contacts = await readAll();
    return contacts.find(contact => contact.id === id);
}

async function create(data) {
    const contacts = await readAll();
    const now = new Date().toISOString();

    const contact = {
        ...selectFields(data),
        id: randomUUID(),
        createdAt: now,
        updatedAt: now
    };

    contacts.push(contact);
    await writeAll(contacts);

    return contact;
}

async function update(id, data, partial = false) {
    const contacts = await readAll();
    const index = contacts.findIndex(contact => contact.id === id);

    if (index === -1) return null;

    const old = contacts[index];

    contacts[index] = {
        ...(partial ? selectFields(old) : {}),
        ...selectFields(data),
        id: old.id,
        createdAt: old.createdAt,
        updatedAt: new Date().toISOString()
    };

    await writeAll(contacts);
    return contacts[index];
}

async function remove(id) {
    const contacts = await readAll();
    const index = contacts.findIndex(contact => contact.id === id);

    if (index === -1) return false;

    contacts.splice(index, 1);
    await writeAll(contacts);

    return true;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    validateContact
};