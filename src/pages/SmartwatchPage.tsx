import React from 'react';
import { SmartwatchPanel } from '../components/SmartwatchPanel';

interface SmartwatchPageProps {
  aqi: number;
}

export const SmartwatchPage: React.FC<SmartwatchPageProps> = ({ aqi }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <SmartwatchPanel aqi={aqi} />
    </div>
  );
};
