import React from 'react';
import { Table } from '@/types/handbook';

interface RangerTableProps {
  data: Table;
  className?: string;
}

export const RangerTable: React.FC<RangerTableProps> = ({ data, className = '' }) => {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="ranger-table">
        <thead>
          <tr>
            {data.headers.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {data.headers.map((header, cellIndex) => (
                <td key={cellIndex}>{row[header]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
