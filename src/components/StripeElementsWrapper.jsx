import { useEffect, useState } from 'react';

export default function StripeElementsWrapper({ darkMode }) {
  const [stripeLoaded, setStripeLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/';
    script.async = true;
    script.onload = () => setStripeLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (stripeLoaded) {
      const elements = window.Stripe('pk_test_51P5JZs2KY').elements({
        appearance: {
          theme: darkMode ? 'night' : 'stripe',
        },
      });

      const card = elements.create('card');
      card.mount('#card-element');
    }
  }, [stripeLoaded, darkMode]);

  return (
    <div className="mt-4">
      <div id="card-element" className="p-3 border rounded-lg"></div>
    </div>
  );
}
