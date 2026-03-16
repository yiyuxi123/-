import React, { useState } from 'react';
import { MonthData, calculateTotalDebt, calculateTotalAssets, calculateTotalIncome } from '../utils/data';
import { Edit2, Check, X } from 'lucide-react';

interface DataEntryProps {
  data: MonthData[];
  onUpdateData: (updatedData: MonthData[]) => void;
}

export default function DataEntry({ data, onUpdateData }: DataEntryProps) {
  const [editingMonth, setEditingMonth] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<MonthData>>({});

  const handleEditClick = (monthData: MonthData) => {
    setEditingMonth(monthData.month);
    setEditForm({ ...monthData });
  };

  const handleCancelEdit = () => {
    setEditingMonth(null);
    setEditForm({});
  };

  const handleSaveEdit = () => {
    if (!editingMonth) return;
    
    const updatedData = data.map(d => 
      d.month === editingMonth ? { ...d, ...editForm } as MonthData : d
    );
    
    onUpdateData(updatedData);
    setEditingMonth(null);
    setEditForm({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof MonthData) => {
    const value = parseFloat(e.target.value) || 0;
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-zinc-800 tracking-tight">数据录入</h2>
          <p className="text-sm text-zinc-500 mt-1">每月17日录入最后数据</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-zinc-200/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-xs text-zinc-600 uppercase bg-zinc-50/80 backdrop-blur-sm border-b border-zinc-200">
              <tr>
                <th className="px-4 py-4 sticky left-0 bg-zinc-50/90 backdrop-blur-sm z-20 font-semibold">月份</th>
                <th className="px-4 py-4 text-center text-rose-700 font-semibold border-l border-zinc-200" colSpan={8}>负债 (Debt)</th>
                <th className="px-4 py-4 text-center text-emerald-700 font-semibold border-l border-zinc-200" colSpan={2}>资产 (Assets)</th>
                <th className="px-4 py-4 text-center text-indigo-700 font-semibold border-l border-zinc-200" colSpan={4}>收入 (Income)</th>
                <th className="px-4 py-4 text-center text-zinc-700 font-semibold border-l border-zinc-200" colSpan={3}>汇总 (Summary)</th>
                <th className="px-4 py-4 text-center sticky right-0 bg-zinc-50/90 backdrop-blur-sm z-20 font-semibold border-l border-zinc-200">操作</th>
              </tr>
              <tr className="border-t border-zinc-200 bg-zinc-50/50">
                <th className="px-4 py-3 sticky left-0 bg-zinc-50/90 backdrop-blur-sm z-20 border-r border-zinc-200"></th>
                {/* Debts */}
                <th className="px-3 py-3 font-medium text-zinc-500">微信</th>
                <th className="px-3 py-3 font-medium text-zinc-500">花呗</th>
                <th className="px-3 py-3 font-medium text-zinc-500">借呗</th>
                <th className="px-3 py-3 font-medium text-zinc-500">京东</th>
                <th className="px-3 py-3 font-medium text-zinc-500">美团</th>
                <th className="px-3 py-3 font-medium text-zinc-500">信用卡</th>
                <th className="px-3 py-3 font-medium text-zinc-500">富民贷</th>
                <th className="px-3 py-3 font-medium text-zinc-500 border-r border-zinc-200">好期贷</th>
                {/* Assets */}
                <th className="px-3 py-3 font-medium text-zinc-500">现金</th>
                <th className="px-3 py-3 font-medium text-zinc-500 border-r border-zinc-200">小荷包</th>
                {/* Income */}
                <th className="px-3 py-3 font-medium text-zinc-500">工资</th>
                <th className="px-3 py-3 font-medium text-zinc-500">私补</th>
                <th className="px-3 py-3 font-medium text-zinc-500">公积金</th>
                <th className="px-3 py-3 font-medium text-zinc-500 border-r border-zinc-200">季度绩效</th>
                {/* Summary */}
                <th className="px-3 py-3 font-medium text-rose-600">总欠款</th>
                <th className="px-3 py-3 font-medium text-emerald-600">总资产</th>
                <th className="px-3 py-3 font-medium text-indigo-600 border-r border-zinc-200">总收入</th>
                <th className="px-4 py-3 sticky right-0 bg-zinc-50/90 backdrop-blur-sm z-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {data.map((row, index) => {
                const isEditing = editingMonth === row.month;
                const currentData = isEditing ? (editForm as MonthData) : row;
                
                const totalDebt = calculateTotalDebt(currentData);
                const totalAssets = calculateTotalAssets(currentData);
                const totalIncome = calculateTotalIncome(currentData);

                // Highlight the current month if it's the last one in the visible list
                const isLatest = index === data.length - 1;

                return (
                  <tr key={row.month} className={`group hover:bg-zinc-50/80 transition-colors ${isLatest ? 'bg-indigo-50/30' : 'bg-white'}`}>
                    <td className={`px-4 py-3 font-mono font-medium text-zinc-900 sticky left-0 z-10 border-r border-zinc-100 ${isLatest ? 'bg-indigo-50/90' : 'bg-white group-hover:bg-zinc-50'}`}>
                      <div className="flex items-center">
                        {isLatest && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2"></div>}
                        {row.month}
                      </div>
                    </td>
                    
                    {/* Debts */}
                    {['wechat', 'huabei', 'jiebei', 'jd', 'meituan', 'creditCard', 'fumin', 'haoqi'].map((field) => {
                      const value = row[field as keyof MonthData] as number;
                      return (
                      <td key={field} className={`px-3 py-3 font-mono ${field === 'haoqi' ? 'border-r border-zinc-100' : ''}`}>
                        {isEditing ? (
                          <input
                            type="number"
                            value={currentData[field as keyof MonthData] || ''}
                            onChange={(e) => handleInputChange(e, field as keyof MonthData)}
                            className="w-24 px-2 py-1.5 text-sm border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 bg-white shadow-sm"
                          />
                        ) : (
                          <span className={value > 0 ? 'text-zinc-700' : 'text-zinc-300'}>
                            {value > 0 ? value.toLocaleString() : '-'}
                          </span>
                        )}
                      </td>
                    )})}

                    {/* Assets */}
                    {['cash', 'xiaohebao'].map((field) => {
                      const value = row[field as keyof MonthData] as number;
                      return (
                      <td key={field} className={`px-3 py-3 font-mono ${field === 'xiaohebao' ? 'border-r border-zinc-100' : ''}`}>
                        {isEditing ? (
                          <input
                            type="number"
                            value={currentData[field as keyof MonthData] || ''}
                            onChange={(e) => handleInputChange(e, field as keyof MonthData)}
                            className="w-24 px-2 py-1.5 text-sm border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 bg-white shadow-sm"
                          />
                        ) : (
                          <span className={value > 0 ? 'text-zinc-700' : 'text-zinc-300'}>
                            {value > 0 ? value.toLocaleString() : '-'}
                          </span>
                        )}
                      </td>
                    )})}

                    {/* Income */}
                    {['salary', 'subsidy', 'providentFund', 'bonus'].map((field) => {
                      const value = row[field as keyof MonthData] as number;
                      return (
                      <td key={field} className={`px-3 py-3 font-mono ${field === 'bonus' ? 'border-r border-zinc-100' : ''}`}>
                        {isEditing ? (
                          <input
                            type="number"
                            value={currentData[field as keyof MonthData] || ''}
                            onChange={(e) => handleInputChange(e, field as keyof MonthData)}
                            className="w-24 px-2 py-1.5 text-sm border border-indigo-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 bg-white shadow-sm"
                          />
                        ) : (
                          <span className={value > 0 ? 'text-zinc-700' : 'text-zinc-300'}>
                            {value > 0 ? value.toLocaleString() : '-'}
                          </span>
                        )}
                      </td>
                    )})}

                    {/* Summary */}
                    <td className="px-3 py-3 font-mono font-medium text-rose-600">
                      {totalDebt > 0 ? `-${totalDebt.toLocaleString()}` : '-'}
                    </td>
                    <td className="px-3 py-3 font-mono font-medium text-emerald-600">
                      {totalAssets > 0 ? totalAssets.toLocaleString() : '-'}
                    </td>
                    <td className="px-3 py-3 font-mono font-medium text-indigo-600 border-r border-zinc-100">
                      {totalIncome > 0 ? totalIncome.toLocaleString() : '-'}
                    </td>

                    {/* Actions */}
                    <td className={`px-4 py-3 sticky right-0 z-10 text-center border-l border-zinc-100 ${isLatest ? 'bg-indigo-50/90' : 'bg-white group-hover:bg-zinc-50'}`}>
                      {isEditing ? (
                        <div className="flex items-center justify-center space-x-2">
                          <button onClick={handleSaveEdit} className="p-1.5 text-emerald-600 hover:bg-emerald-100 rounded-md transition-colors" title="保存">
                            <Check size={16} strokeWidth={2.5} />
                          </button>
                          <button onClick={handleCancelEdit} className="p-1.5 text-rose-600 hover:bg-rose-100 rounded-md transition-colors" title="取消">
                            <X size={16} strokeWidth={2.5} />
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => handleEditClick(row)} className="p-1.5 text-zinc-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors" title="编辑">
                          <Edit2 size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
