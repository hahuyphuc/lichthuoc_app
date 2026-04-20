import { useState } from 'react';
import { MedicationHome } from './components/MedicationHome';
import { HealthMetrics } from './components/HealthMetrics';
import { FamilyNotifications } from './components/FamilyNotifications';
import { Pill, Activity, Users } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'medications' | 'health' | 'family'>('medications');

  return (
    <div className="size-full bg-gradient-to-b from-blue-50 to-white flex flex-col max-w-md mx-auto">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'medications' && <MedicationHome />}
        {activeTab === 'health' && <HealthMetrics />}
        {activeTab === 'family' && <FamilyNotifications />}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="grid grid-cols-3 gap-0">
          <button
            onClick={() => setActiveTab('medications')}
            className={`flex flex-col items-center justify-center py-4 px-2 transition-colors ${
              activeTab === 'medications'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <Pill className="w-8 h-8 mb-1" strokeWidth={2} />
            <span className="text-sm">Thuốc</span>
          </button>

          <button
            onClick={() => setActiveTab('health')}
            className={`flex flex-col items-center justify-center py-4 px-2 transition-colors ${
              activeTab === 'health'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <Activity className="w-8 h-8 mb-1" strokeWidth={2} />
            <span className="text-sm">Sức khỏe</span>
          </button>

          <button
            onClick={() => setActiveTab('family')}
            className={`flex flex-col items-center justify-center py-4 px-2 transition-colors ${
              activeTab === 'family'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <Users className="w-8 h-8 mb-1" strokeWidth={2} />
            <span className="text-sm">Người thân</span>
          </button>
        </div>
      </nav>
    </div>
  );
}