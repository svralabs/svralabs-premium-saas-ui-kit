export const billing = {
  currentPlan: 'Premium',
  nextBillingDate: '2023-12-15',
  paymentMethods: [
    { id: 1, type: 'Visa', lastFour: '4242', expiry: '12/24' },
  ],
  invoices: [
    { id: 1, date: '2023-11-01', amount: 99.99, status: 'Paid' },
    { id: 2, date: '2023-10-01', amount: 99.99, status: 'Paid' },
  ],
};

export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    features: ['10 projects', '5 GB storage', 'Basic support'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99,
    features: ['Unlimited projects', '100 GB storage', 'Priority support'],
  },
];
