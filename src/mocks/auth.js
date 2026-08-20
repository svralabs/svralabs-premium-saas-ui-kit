// src/mocks/billing.js
export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 9.99,
    features: ['10 projects', '1 GB storage'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29.99,
    features: ['Unlimited projects', '10 GB storage', 'Priority support'],
  },
];

export const invoices = [
  {
    id: 'inv-001',
    date: '2023-01-15',
    amount: 9.99,
    status: 'paid',
  },
  {
    id: 'inv-002',
    date: '2023-02-15',
    amount: 29.99,
    status: 'paid',
  },
];
