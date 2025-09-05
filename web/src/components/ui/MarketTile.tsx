import React from 'react';

interface MarketTileProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon?: React.ReactNode;
}

export const MarketTile: React.FC<MarketTileProps> = ({ title, value, change, isPositive, icon }) => {
  const changeColor = isPositive ? 'text-green-500' : 'text-red-500';

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex items-center space-x-4">
      {icon && <div className="flex-shrink-0">{icon}</div>}
      <div className="flex-grow">
        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h4>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className={`text-sm font-medium ${changeColor}`}>{change}</p>
      </div>
    </div>
  );
};
