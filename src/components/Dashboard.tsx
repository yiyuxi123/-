import React from 'react';
import { MonthData, calculateTotalDebt, calculateTotalAssets, calculateTotalIncome, calculateNetWorth } from '../utils/data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Wallet, TrendingDown, TrendingUp, PiggyBank } from 'lucide-react';

interface DashboardProps {
  data: MonthData[];
}

export default function Dashboard({ data }: DashboardProps) {
  if (!data || data.length === 0) return <div>暂无数据</div>;

  // Find the latest month with actual debt data
  const latestDebtMonth = [...data].reverse().find(d => calculateTotalDebt(d) > 0) || data[data.length - 1];
  
  const totalDebt = calculateTotalDebt(latestDebtMonth);
  const totalAssets = calculateTotalAssets(latestDebtMonth);
  const netWorth = calculateNetWorth(latestDebtMonth);
  const latestIncome = calculateTotalIncome(latestDebtMonth);

  const chartData = data.filter(d => calculateTotalDebt(d) > 0 || calculateTotalAssets(d) > 0 || calculateTotalIncome(d) > 0).map(d => ({
    month: d.month,
    debt: calculateTotalDebt(d),
    assets: calculateTotalAssets(d),
    netWorth: calculateNetWorth(d),
    income: calculateTotalIncome(d)
  }));

  const formatCurrency = (val: number) => `¥${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-zinc-800 tracking-tight">财务总览</h2>
        <div className="text-sm text-zinc-500 bg-zinc-100 px-3 py-1 rounded-full border border-zinc-200">
          数据截至: <span className="font-mono font-medium text-zinc-700">{latestDebtMonth.month}</span>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/60 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingDown size={80} />
          </div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
              <TrendingDown size={20} />
            </div>
            <p className="text-sm text-zinc-500 font-medium">总欠款</p>
          </div>
          <div>
            <p className="text-3xl font-mono font-semibold text-zinc-900 tracking-tight">{formatCurrency(totalDebt)}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/60 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <PiggyBank size={80} />
          </div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <PiggyBank size={20} />
            </div>
            <p className="text-sm text-zinc-500 font-medium">总资产</p>
          </div>
          <div>
            <p className="text-3xl font-mono font-semibold text-zinc-900 tracking-tight">{formatCurrency(totalAssets)}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/60 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Wallet size={80} />
          </div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Wallet size={20} />
            </div>
            <p className="text-sm text-zinc-500 font-medium">净资产</p>
          </div>
          <div>
            <p className={`text-3xl font-mono font-semibold tracking-tight ${netWorth < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {formatCurrency(netWorth)}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/60 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp size={80} />
          </div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <TrendingUp size={20} />
            </div>
            <p className="text-sm text-zinc-500 font-medium">最近收入</p>
          </div>
          <div>
            <p className="text-3xl font-mono font-semibold text-zinc-900 tracking-tight">
              {formatCurrency(latestIncome)}
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/60">
          <h3 className="text-base font-semibold text-zinc-800 mb-6 flex items-center">
            <div className="w-2 h-2 rounded-full bg-rose-500 mr-2"></div>
            资产与负债趋势
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a', fontFamily: 'JetBrains Mono' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a', fontFamily: 'JetBrains Mono' }} tickFormatter={(value) => `¥${value/1000}k`} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`¥${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, '']}
                  labelStyle={{ fontWeight: 'bold', color: '#3f3f46', marginBottom: '4px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Line type="monotone" dataKey="debt" name="总欠款" stroke="#e11d48" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                <Line type="monotone" dataKey="assets" name="总资产" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200/60">
          <h3 className="text-base font-semibold text-zinc-800 mb-6 flex items-center">
            <div className="w-2 h-2 rounded-full bg-indigo-500 mr-2"></div>
            收入趋势
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a', fontFamily: 'JetBrains Mono' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a', fontFamily: 'JetBrains Mono' }} tickFormatter={(value) => `¥${value/1000}k`} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`¥${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, '总收入']}
                  cursor={{ fill: '#f4f4f5' }}
                  labelStyle={{ fontWeight: 'bold', color: '#3f3f46', marginBottom: '4px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="income" name="总收入" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
