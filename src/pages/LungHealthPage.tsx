import React from 'react';
import { LungHealthProfile, LungHealthReport as LungHealthReportType } from '../types';
import { LungHealthForm } from '../components/LungHealthForm';
import { LungHealthReport } from '../components/LungHealthReport';

interface LungHealthPageProps {
  handleLungAnalysis: (profile: LungHealthProfile) => void;
  lungLoading: boolean;
  lungReport: LungHealthReportType | null;
}

export const LungHealthPage: React.FC<LungHealthPageProps> = ({ 
  handleLungAnalysis, lungLoading, lungReport 
}) => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <LungHealthForm onSubmit={handleLungAnalysis} loading={lungLoading} />
      {lungReport && <LungHealthReport report={lungReport} />}
    </div>
  );
};
