import React from 'react';
import PayPalButton from './PayPalButton';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface PayPalSubscriptionProps {
  onClose: () => void;
}

const PayPalSubscription: React.FC<PayPalSubscriptionProps> = ({ onClose }) => {
  
  const packages = [
    {
      name: 'Basic',
      price: '4.99',
      currency: 'USD',
      description: 'Monthly unlimited readings',
      credits: 'unlimited'
    },
    {
      name: 'Annual',
      price: '39.99', 
      currency: 'USD',
      description: 'Yearly unlimited readings (Save 33%)',
      credits: 'unlimited'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-bold mb-2">PayPal Subscription</h3>
        <p className="text-gray-600">Choose your plan for unlimited tarot readings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {packages.map((pkg) => (
          <Card key={pkg.name} className="p-6 space-y-4">
            <div className="text-center">
              <h4 className="font-bold text-lg">{pkg.name}</h4>
              <p className="text-2xl font-bold text-blue-600">
                ${pkg.price} {pkg.currency}
              </p>
              <p className="text-sm text-gray-600">{pkg.description}</p>
            </div>
            
            <div className="space-y-2">
              <div className="bg-blue-50 p-3 rounded">
                <PayPalButton
                  amount={pkg.price}
                  currency={pkg.currency}
                  intent="CAPTURE"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
};

export default PayPalSubscription;