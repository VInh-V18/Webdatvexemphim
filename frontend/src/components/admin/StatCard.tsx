import type { ReactNode } from 'react';

interface StatCardProps {
  icon: string;
  label: string;
  value: ReactNode;
  color?: string;
}

const StatCard = ({ icon, label, value, color = 'primary' }: StatCardProps) => (
  <div className="col-md-3 col-sm-6 mb-3">
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex align-items-center gap-3">
        <div className={`rounded-circle bg-${color} bg-opacity-10 text-${color} d-flex align-items-center justify-content-center`} style={{ width: 50, height: 50 }}>
          <i className={`bi ${icon} fs-4`} />
        </div>
        <div>
          <div className="text-muted small">{label}</div>
          <div className="fs-5 fw-bold">{value}</div>
        </div>
      </div>
    </div>
  </div>
);

export default StatCard;
