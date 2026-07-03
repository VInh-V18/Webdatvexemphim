import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import type { RevenueChartPoint } from '../../services/adminService';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface RevenueChartProps {
  data: RevenueChartPoint[];
}

// Monthly revenue bar chart for the admin dashboard.
const RevenueChart = ({ data }: RevenueChartProps) => {
  const chartData = {
    labels: data.map((d) => `T${d.month}`),
    datasets: [
      {
        label: 'Doanh thu (VNĐ)',
        data: data.map((d) => d.revenue),
        backgroundColor: '#e50914',
      },
    ],
  };

  return <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />;
};

export default RevenueChart;
