import type { ReactNode } from 'react';
import Pagination from '../common/Pagination';

export interface DataTableColumn<T> {
  key: string;
  label: string;
  render?: (row: T) => ReactNode;
}

interface DataTablePagination {
  page: number;
  totalPages: number;
}

interface DataTableProps<T extends { id: number | string }> {
  columns: DataTableColumn<T>[];
  rows: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  pagination?: DataTablePagination;
  onPageChange?: (page: number) => void;
}

// Generic admin table: columns = [{ key, label, render? }], rows = data array.
// Renders Edit/Delete buttons per row when the corresponding handlers are passed.
const DataTable = <T extends { id: number | string }>({
  columns,
  rows,
  onEdit,
  onDelete,
  pagination,
  onPageChange,
}: DataTableProps<T>) => (
  <div>
    <div className="table-responsive">
      <table className="table table-hover align-middle bg-white">
        <thead className="table-light">
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {(onEdit || onDelete) && <th className="text-end">Hành động</th>}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length + 1} className="text-center text-muted py-4">Không có dữ liệu</td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? '')}</td>
              ))}
              {(onEdit || onDelete) && (
                <td className="text-end">
                  {onEdit && (
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(row)}>
                      <i className="bi bi-pencil-square" />
                    </button>
                  )}
                  {onDelete && (
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(row)}>
                      <i className="bi bi-trash" />
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {pagination && onPageChange && (
      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={onPageChange} />
    )}
  </div>
);

export default DataTable;
