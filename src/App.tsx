import React, { useState, useEffect } from 'react';
import { initialData, MonthData, isFutureMonth } from './utils/data';
import Dashboard from './components/Dashboard';
import DataEntry from './components/DataEntry';
import { LayoutDashboard, TableProperties, RefreshCw, WalletCards } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'data'>('dashboard');
  const [data, setData] = useState<MonthData[]>(initialData);

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('debtTrackerData');
    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to parse saved data', e);
      }
    }
  }, []);

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem('debtTrackerData', JSON.stringify(data));
  }, [data]);

  const handleResetData = () => {
    if (window.confirm('确定要重置所有数据为初始状态吗？\n(Are you sure you want to reset all data to initial state?)')) {
      setData(initialData);
    }
  };

  const visibleData = data.filter(d => !isFutureMonth(d.month));

  const handleUpdateData = (updatedVisibleData: MonthData[]) => {
    setData(prevData => {
      const newData = [...prevData];
      updatedVisibleData.forEach(updatedItem => {
        const index = newData.findIndex(d => d.month === updatedItem.month);
        if (index !== -1) {
          newData[index] = updatedItem;
        }
      });
      return newData;
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-zinc-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-sm">
                  <WalletCards size={20} className="text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight text-zinc-900">债务记录</span>
              </div>
              <div className="hidden sm:flex sm:space-x-1">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`
                    ${activeTab === 'dashboard' ? 'bg-zinc-100 text-zinc-900 font-medium' : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50'}
                    inline-flex items-center px-4 py-2 rounded-lg text-sm transition-all duration-200
                  `}
                >
                  <LayoutDashboard className="mr-2" size={16} />
                  总览
                </button>
                <button
                  onClick={() => setActiveTab('data')}
                  className={`
                    ${activeTab === 'data' ? 'bg-zinc-100 text-zinc-900 font-medium' : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50'}
                    inline-flex items-center px-4 py-2 rounded-lg text-sm transition-all duration-200
                  `}
                >
                  <TableProperties className="mr-2" size={16} />
                  数据录入
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleResetData}
                className="inline-flex items-center px-3 py-1.5 border border-zinc-200 shadow-sm text-sm font-medium rounded-lg text-zinc-600 bg-white hover:bg-zinc-50 hover:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
              >
                <RefreshCw className="mr-2 text-zinc-400" size={14} />
                重置数据
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div className="sm:hidden bg-white border-b border-zinc-200 flex p-2 gap-2">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`
            ${activeTab === 'dashboard' ? 'bg-zinc-100 text-zinc-900 font-medium' : 'text-zinc-500 hover:text-zinc-700'}
            flex-1 py-2.5 px-4 rounded-lg text-sm flex items-center justify-center transition-colors
          `}
        >
          <LayoutDashboard className="mr-2" size={16} />
          总览
        </button>
        <button
          onClick={() => setActiveTab('data')}
          className={`
            ${activeTab === 'data' ? 'bg-zinc-100 text-zinc-900 font-medium' : 'text-zinc-500 hover:text-zinc-700'}
            flex-1 py-2.5 px-4 rounded-lg text-sm flex items-center justify-center transition-colors
          `}
        >
          <TableProperties className="mr-2" size={16} />
          数据录入
        </button>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
        {activeTab === 'dashboard' ? (
          <Dashboard data={visibleData} />
        ) : (
          <DataEntry data={visibleData} onUpdateData={handleUpdateData} />
        )}
      </main>
    </div>
  );
}
