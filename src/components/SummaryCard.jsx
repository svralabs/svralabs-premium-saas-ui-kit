export default function SummaryCard({ title, value, change, changeType }) {
  const changeColor = changeType === 'positive' ? 'text-green-600' : 'text-red-600';
  const icon = changeType === 'positive' ? 'trending_up' : 'trending_down';

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <span className="material-symbols-outlined text-gray-400">more_horiz</span>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <div className="flex items-center">
          <span className={`material-symbols-outlined ${changeColor} mr-1`}>{icon}</span>
          <span className={`text-sm font-medium ${changeColor}`}>{change}</span>
        </div>
      </div>
    </div>
  );
}
