import { useState } from 'react';
import PlanCard from '../components/PlanCard';
import PaymentHistory from '../components/PaymentHistory';

export default function Billing() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const mockPlan = {
    name: 'Pro Plan',
    price: '$19.99',
    billingCycle: 'Monthly',
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      'Custom branding'
    ]
  };

  const mockPayments = [
    { id: 1, date: '2023-05-01', amount: '$19.99', status: 'Paid', invoice: 'INV-2023-05-001' },
    { id: 2, date: '2023-04-01', amount: '$19.99', status: 'Paid', invoice: 'INV-2023-04-001' },
    { id: 3, date: '2023-03-01', amount: '$19.99', status: 'Paid', invoice: 'INV-2023-03-001' },
    { id: 4, date: '2023-02-01', amount: '$19.99', status: 'Paid', invoice: 'INV-2023-02-001' },
    { id: 5, date: '2023-01-01', amount: '$19.99', status: 'Paid', invoice: 'INV-2023-01-001' }
  ];

  const handleUpgrade = () => {
    setShowUpgradeModal(true);
  };

  const handleDownloadInvoice = (invoiceId) => {
    // Mock PDF download
    console.log(`Downloading invoice: ${invoiceId}`);
    // TODO: Implement actual Stripe invoice download
    // const { pdf } = await stripe.invoices.retrieve(invoiceId);
    // const link = document.createElement('a');
    // link.href = pdf;
    // link.download = `invoice_${invoiceId}.pdf`;
    // link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Billing</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <PlanCard
              plan={mockPlan}
              onUpgrade={handleUpgrade}
            />
          </div>

          <div className="lg:col-span-2">
            <PaymentHistory
              payments={mockPayments}
              onDownloadInvoice={handleDownloadInvoice}
            />
          </div>
        </div>
      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Upgrade Plan</h2>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="text-gray-400 hover:text-gray-500"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900">Pro Plan</h3>
                <p className="text-gray-500">$19.99/month</p>
                <button className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">
                  Current Plan
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900">Enterprise Plan</h3>
                <p className="text-gray-500">$49.99/month</p>
                <button className="mt-4 w-full bg-white text-indigo-600 border border-indigo-600 py-2 px-4 rounded-md hover:bg-indigo-50">
                  Upgrade
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
