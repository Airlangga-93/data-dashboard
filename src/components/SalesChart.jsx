import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Sen', omset: 4000 },
  { name: 'Sel', omset: 3000 },
  { name: 'Rab', omset: 5000 },
  { name: 'Kam', omset: 2780 },
  { name: 'Jum', omset: 6890 },
  { name: 'Sab', omset: 4390 },
  { name: 'Min', omset: 8490 },
];

const SalesChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorOmset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
        <Tooltip 
          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
        />
        <Area 
          type="monotone" 
          dataKey="omset" 
          stroke="#2563eb" 
          strokeWidth={3} 
          fillOpacity={1} 
          fill="url(#colorOmset)" 
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default SalesChart;