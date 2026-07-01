import { useEffect, useState } from 'react';
import adminService from '../../services/adminService';
import StatCard from '../../components/admin/StatCard';
import RevenueChart from '../../components/admin/RevenueChart';
import TicketChart from '../../components/admin/TicketChart';
import Loader from '../../components/common/Loader';

const formatCurrency = (value) => Number(value).toLocaleString('vi-VN') + ' đ';

const DashboardPage = () => {
  const [summary, setSummary] = useState(null);
  const [revenueChart, setRevenueChart] = useState([]);
  const [ticketChart, setTicketChart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminService.getSummary(), adminService.getRevenueChart(), adminService.getTicketChart()])
      .then(([summaryRes, revenueRes, ticketRes]) => {
        setSummary(summaryRes.data);
        setRevenueChart(revenueRes.data);
        setTicketChart(ticketRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">Dashboard</h3>

      <div className="row">
        <StatCard icon="bi-cash-coin" label="Tổng doanh thu" value={formatCurrency(summary.totalRevenue)} color="success" />
        <StatCard icon="bi-ticket-perforated" label="Vé đã bán" value={summary.ticketsSold} color="primary" />
        <StatCard icon="bi-calendar-check" label="Vé hôm nay" value={summary.ticketsToday} color="warning" />
        <StatCard icon="bi-film" label="Phim đang chiếu" value={summary.nowShowingCount} color="danger" />
        <StatCard icon="bi-people" label="Người dùng" value={summary.userCount} color="info" />
      </div>

      <div className="row mt-4">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Doanh thu theo tháng</h6>
              <RevenueChart data={revenueChart} />
            </div>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3">Số vé bán theo tháng</h6>
              <TicketChart data={ticketChart} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
