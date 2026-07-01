const { Op, fn, col, literal } = require('sequelize');
const { Booking, BookingDetail, Movie, User } = require('../models');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get admin dashboard summary statistics
// @route   GET /api/dashboard/summary
// @access  Private/Admin
const getSummary = asyncHandler(async (req, res) => {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [totalRevenue, ticketsSold, ticketsToday, nowShowingCount, userCount] = await Promise.all([
    Booking.sum('total_price', { where: { status: 'paid' } }),
    BookingDetail.count({ include: [{ model: Booking, where: { status: 'paid' }, attributes: [] }] }),
    BookingDetail.count({
      include: [{ model: Booking, where: { status: 'paid', booking_date: { [Op.gte]: startOfToday } }, attributes: [] }],
    }),
    Movie.count({ where: { status: 'now_showing' } }),
    User.count(),
  ]);

  res.json({
    success: true,
    data: {
      totalRevenue: totalRevenue || 0,
      ticketsSold: ticketsSold || 0,
      ticketsToday: ticketsToday || 0,
      nowShowingCount,
      userCount,
    },
  });
});

// @desc    Get monthly revenue chart data for the current year
// @route   GET /api/dashboard/revenue-chart
// @access  Private/Admin
const getRevenueChart = asyncHandler(async (req, res) => {
  const year = req.query.year || new Date().getFullYear();

  const rows = await Booking.findAll({
    attributes: [
      [fn('MONTH', col('booking_date')), 'month'],
      [fn('SUM', col('total_price')), 'revenue'],
    ],
    where: {
      status: 'paid',
      booking_date: { [Op.gte]: `${year}-01-01`, [Op.lt]: `${Number(year) + 1}-01-01` },
    },
    group: [literal('month')],
    raw: true,
  });

  const chart = Array.from({ length: 12 }, (_, i) => {
    const found = rows.find((r) => Number(r.month) === i + 1);
    return { month: i + 1, revenue: found ? Number(found.revenue) : 0 };
  });

  res.json({ success: true, data: chart });
});

// @desc    Get monthly ticket-count chart data for the current year
// @route   GET /api/dashboard/ticket-chart
// @access  Private/Admin
const getTicketChart = asyncHandler(async (req, res) => {
  const year = req.query.year || new Date().getFullYear();

  const rows = await BookingDetail.findAll({
    attributes: [
      [fn('MONTH', col('Booking.booking_date')), 'month'],
      [fn('COUNT', col('BookingDetail.id')), 'tickets'],
    ],
    include: [
      {
        model: Booking,
        attributes: [],
        where: {
          status: 'paid',
          booking_date: { [Op.gte]: `${year}-01-01`, [Op.lt]: `${Number(year) + 1}-01-01` },
        },
      },
    ],
    group: [literal('month')],
    raw: true,
  });

  const chart = Array.from({ length: 12 }, (_, i) => {
    const found = rows.find((r) => Number(r.month) === i + 1);
    return { month: i + 1, tickets: found ? Number(found.tickets) : 0 };
  });

  res.json({ success: true, data: chart });
});

module.exports = { getSummary, getRevenueChart, getTicketChart };
