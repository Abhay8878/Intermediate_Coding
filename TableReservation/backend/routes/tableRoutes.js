const express = require('express');
const { fetchTables } = require('../controllers/tablesController');

const fetchRoutes = express.Router();

fetchRoutes.post('/table-availability', fetchTables)

module.exports = {fetchRoutes}