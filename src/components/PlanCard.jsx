export default function PlanCard({ plan, onUpgrade }) {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Current Plan</h2>
        <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
          {plan.name}
        </span>
      </div>

      <div className="mb-6">
        <p className="text-3xl font-bold text-gray-900">{plan.price}</p>
        <p className="text-sm text-gray-500">per {plan.billingCycle.toLowerCase()}</p>
      </div>

      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-900 mb-2">Features</h3>
        <ul className="space-y-2">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="material-symbols-outlined text-green-500 mr-2">check</span>
              <span className="text-sm text-gray-600">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={onUpgrade}
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
      >
        Upgrade Plan
      </button>
    </div>
  );
}
