import React from 'react';

const StatusPill = ({ status }) => {
  const getStatusConfig = () => {
    switch (status.toLowerCase()) {
      case 'approved':
      case 'valid':
        return { text: 'bg-green-100 text-green-800', dot: 'bg-green-500', label: status };
      case 'rejected':
      case 'expired':
        return { text: 'bg-red-100 text-red-800', dot: 'bg-red-500', label: status };
      case 'pending':
        return { text: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-500', label: status };
      default:
        return { text: 'bg-gray-100 text-gray-800', dot: 'bg-gray-500', label: status };
    }
  };

  const config = getStatusConfig();

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.text}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot} animate-pulse-slow`}></span>
      <span className="uppercase tracking-wider">{config.label}</span>
    </span>
  );
};

export default StatusPill;
