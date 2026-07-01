const express = require('express');
const router = express.Router();
const { getSummary, getRevenueChart, getTicketChart } = require('../controllers/dashboardController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/summary', protect, admin, getSummary);
router.get('/revenue-chart', protect, admin, getRevenueChart);
router.get('/ticket-chart', protect, admin, getTicketChart);

module.exports = router;
