import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js';
import type { TicketChartPoint } from '../../services/adminService';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

interface TicketChartProps {
  data: TicketChartPoint[];
}

// Monthly ticket-count line chart for the admin dashboard.
const TicketChart = ({ data }: TicketChartProps) => {
  const chartData = {
    labels: data.map((d) => `T${d.month}`),
    datasets: [
      {
        label: 'Số vé đã bán',
        data: data.map((d) => d.tickets),
        borderColor: '#141414',
        backgroundColor: '#141414',
        tension: 0.3,
      },
    ],
  };

  return <Line data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
};

export default TicketChart;
