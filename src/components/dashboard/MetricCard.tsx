import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendPositive?: boolean;
  progress?: number; // 0 to 100
}

export default function MetricCard({ title, value, trend, trendPositive, progress }: MetricCardProps) {
  return (
    <div className="metric-card glass-panel hover-lift">
      <h3>{title}</h3>
      <div className="metric-value">{value}</div>
      {trend && (
        <p className={`metric-trend ${trendPositive ? 'positive' : 'negative'}`}>{trend}</p>
      )}
      {progress !== undefined && (
        <div className="progress-bar mt-2">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${progress}%`, 
              backgroundColor: progress > 90 ? 'var(--danger)' : 'var(--success)' 
            }}
          ></div>
        </div>
      )}
    </div>
  );
}
