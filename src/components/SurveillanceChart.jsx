import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { day: 'Mon', coverage: 88 },
  { day: 'Tue', coverage: 92 },
  { day: 'Wed', coverage: 78 },
  { day: 'Thu', coverage: 85 },
  { day: 'Fri', coverage: 90 },
  { day: 'Sat', coverage: 82 },
  { day: 'Sun', coverage: 87 },
];

export default function SurveillanceChart() {
  const avgCoverage = Math.round(data.reduce((a, b) => a + b.coverage, 0) / data.length);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300 animate-fadeInUp">
      <div className="flex items-start justify-between mb-4 sm:mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">Weekly Surveillance Coverage</h3>
          <p className="text-xs text-gray-500 mt-1">Average coverage: <span className="font-bold text-green-700">{avgCoverage}%</span></p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} barSize={40} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2e7d32" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#4caf50" stopOpacity={0.6} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280', fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            domain={[0, 100]}
          />
          <Tooltip
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              backgroundColor: '#ffffff',
            }}
            formatter={(value) => [`${value}%`, 'Coverage']}
            labelStyle={{ color: '#1a1a1a' }}
            cursor={{ fill: 'rgba(46, 125, 50, 0.05)' }}
          />
          <Bar dataKey="coverage" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
