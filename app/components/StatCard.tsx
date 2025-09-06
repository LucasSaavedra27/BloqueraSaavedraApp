'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';

interface StatCardProps {
  title: string;
  value: string;
  period: string;
  percentage: string;
  isPositive: boolean;
  children?: React.ReactNode;
}

export default function StatCard({ 
  title, 
  value, 
  period, 
  percentage, 
  isPositive,
  children 
}: StatCardProps) {
  return (
    <div className="bg-slate-800 rounded-lg p-4 sm:p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-slate-300 text-sm font-medium">{title}</h3>
      </div>
      
      <div className="mb-3 sm:mb-4">
        <div className="text-xl sm:text-2xl font-bold text-white mb-1">{value}</div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-400">{period}</span>
          <div className={clsx(
            'flex items-center gap-1',
            isPositive ? 'text-green-400' : 'text-red-400'
          )}>
            {isPositive ? (
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
            ) : (
              <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
            )}
            <span>{percentage}</span>
          </div>
        </div>
      </div>
      
      {children && (
        <div className="mt-3 sm:mt-4">
          {children}
        </div>
      )}
    </div>
  );
}
