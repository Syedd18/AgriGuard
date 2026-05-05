export default function StatCard({ icon, iconBg, title, value, status, statusColor }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 flex flex-col gap-2 sm:gap-3 hover:shadow-lg hover:border-gray-200 transition-all duration-300 hover:scale-105 cursor-pointer group animate-fadeInUp">
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
          style={{ backgroundColor: iconBg || '#f0fdf4' }}
        >
          {icon}
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{value}</span>
        </div>
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        {status && (
          <div className="flex items-center gap-1.5 mt-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse-slow"
              style={{ backgroundColor: statusColor || '#22c55e' }}
            />
            <span className="text-xs font-semibold" style={{ color: statusColor || '#22c55e' }}>
              {status}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
