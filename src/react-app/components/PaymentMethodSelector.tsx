import PayPalPaymentForm from './PayPalPaymentForm';

interface PaymentMethodSelectorProps {
  planType: 'basic' | 'pro' | 'premium';
  billingCycle: 'monthly' | 'yearly';
  amount: number;
  onSuccess: (paymentId: string) => void;
  onCancel: () => void;
  className?: string;
}

export default function PaymentMethodSelector({
  planType,
  billingCycle,
  amount,
  onSuccess,
  onCancel,
  className = ''
}: PaymentMethodSelectorProps) {
  // Directly show PayPal payment since Stripe is deactivated
  return (
    <PayPalPaymentForm
      planType={planType}
      billingCycle={billingCycle}
      amount={amount}
      onSuccess={onSuccess}
      onCancel={onCancel}
      className={className}
    />
  );

  // This component now directly renders PayPal payment
  // Stripe payments are deactivated
}
