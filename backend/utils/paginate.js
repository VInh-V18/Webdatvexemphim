// Normalizes page/limit query params and returns Sequelize offset/limit
// plus a helper to build a consistent paginated response payload.
const getPagination = (query) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
};

const buildPaginatedResponse = (rows, count, page, limit) => ({
  items: rows,
  pagination: {
    total: count,
    page,
    limit,
    totalPages: Math.ceil(count / limit) || 1,
  },
});

module.exports = { getPagination, buildPaginatedResponse };
