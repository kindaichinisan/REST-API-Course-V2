/**
 * Setup the Database URL
 */

 // mongodb+srv://admin:<password>@cluster0-46e5h.mongodb.net/test?retryWrites=true&w=majority

require('dotenv').config();

const required = ['DB_USER', 'DB_PASSWORD', 'DB_NAME', 'CLUSTER_HOST'];
const missing = required.filter(name => !process.env[name]);

if (missing.length) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
}

const DB_USER = encodeURIComponent(process.env.DB_USER);
const DB_PASSWORD = encodeURIComponent(process.env.DB_PASSWORD);
const DB_NAME = encodeURIComponent(process.env.DB_NAME);
const CLUSTER_HOST = process.env.CLUSTER_HOST;

exports.DB_URI = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@${CLUSTER_HOST}/${DB_NAME}?retryWrites=true&w=majority&authSource=admin`;