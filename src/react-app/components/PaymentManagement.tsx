import { useState, useEffect } from 'react';
import { 
  CreditCard, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Mail, 
  Smartphone,
  Loader2,
  Plus,
  Eye,
  Send
} from 'lucide-react';

interface PaymentRecord {
  id: number;
  user_id: string;
  plan_type: string;
  billing_cycle: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_reference?: string;
  payment_status: 'pending' | 'confirmed' | 'failed' | 'expired';
  confirmed_by?: string;
  confirmed_at?: string;
  expires_at?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

interface PaymentNotification {
  id: number;
  payment_id: number;
  notification_type: 'email' | 'sms' | 'both';
  recipient_email?: string;
  recipient_phone?: string;
  subject: string;
  message: string;
  status: 'pending' | 'sent' | 'failed';
  sent_at?: string;
  error_message?: string;
}

export default function PaymentManagement() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [notifications, setNotifications] = useState<PaymentNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState<PaymentRecord | null>(null);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [processing, setProcessing] = useState(false);

  const [newPayment, setNewPayment] = useState({
    user_id: '',
    plan_type: 'Basic',
    billing_cycle: 'monthly',
    amount: 9.99,
    payment_method: 'bank_transfer',
    payment_reference: '',
    notes: ''
  });

  const [confirmationDetails, setConfirmationDetails] = useState({
    sendEmail: true,
    sendSMS: false,
    recipientEmail: '',
    recipientPhone: '',
    customMessage: ''
  });

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const [paymentsResponse, notificationsResponse] = await Promise.all([
        fetch('/api/admin/payments'),
        fetch('/api/admin/payment-notifications')
      ]);

      if (paymentsResponse.ok && notificationsResponse.ok) {
        const [paymentsData, notificationsData] = await Promise.all([
          paymentsResponse.json(),
          notificationsResponse.json()
        ]);

        setPayments(paymentsData);
        setNotifications(notificationsData);
      }
    } catch (error) {
      console.error('Failed to load payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const createPayment = async () => {
    if (!newPayment.user_id.trim()) {
      alert('Please enter a user ID');
      return;
    }

    setProcessing(true);
    try {
      const response = await fetch('/api/admin/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPayment),
      });

      if (response.ok) {
        loadPayments();
        setShowAddPayment(false);
        setNewPayment({
          user_id: '',
          plan_type: 'Basic',
          billing_cycle: 'monthly',
          amount: 9.99,
          payment_method: 'bank_transfer',
          payment_reference: '',
          notes: ''
        });
      } else {
        const error = await response.json();
        alert(`Failed to create payment: ${error.error}`);
      }
    } catch (error) {
      console.error('Failed to create payment:', error);
      alert('Network error. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const confirmPayment = async () => {
    if (!selectedPayment) return;

    setProcessing(true);
    try {
      const response = await fetch(`/api/admin/payments/${selectedPayment.id}/confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(confirmationDetails),
      });

      if (response.ok) {
        loadPayments();
        setShowConfirmDialog(false);
        setSelectedPayment(null);
        setConfirmationDetails({
          sendEmail: true,
          sendSMS: false,
          recipientEmail: '',
          recipientPhone: '',
          customMessage: ''
        });
      } else {
        const error = await response.json();
        alert(`Failed to confirm payment: ${error.error}`);
      }
    } catch (error) {
      console.error('Failed to confirm payment:', error);
      alert('Network error. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'expired':
        return 'bg-grey-100 text-grey-800 border-grey-200';
      default:
        return 'bg-grey-100 text-grey-800 border-grey-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'failed':
        return <XCircle className="h-4 w-4" />;
      case 'expired':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  const getPaymentNotifications = (paymentId: number) => {
    return notifications.filter(n => n.payment_id === paymentId);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-grey-900 flex items-center">
          <CreditCard className="h-6 w-6 mr-3 text-blue-600" />
          Payment Management
        </h2>
        
        <button
          onClick={() => setShowAddPayment(true)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colours"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Payment Record
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-grey-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">{payments.filter(p => p.payment_status === 'pending').length}</p>
              <p className="text-sm text-grey-600">Pending Payments</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-grey-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">{payments.filter(p => p.payment_status === 'confirmed').length}</p>
              <p className="text-sm text-grey-600">Confirmed Payments</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-grey-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">
                {formatCurrency(
                  payments
                    .filter(p => p.payment_status === 'confirmed')
                    .reduce((sum, p) => sum + p.amount, 0),
                  'GBP'
                )}
              </p>
              <p className="text-sm text-grey-600">Total Revenue</p>
            </div>
            <CreditCard className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg border border-grey-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">{notifications.filter(n => n.status === 'sent').length}</p>
              <p className="text-sm text-grey-600">Notifications Sent</p>
            </div>
            <Send className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-grey-100">
        <div className="p-6 border-b border-grey-200">
          <h3 className="text-lg font-medium text-grey-900">Payment Records</h3>
          <p className="text-sm text-grey-600">Manage subscription payments and confirmations</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-grey-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Reference</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Notifications</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-grey-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-grey-200">
              {payments.map((payment) => {
                const paymentNotifications = getPaymentNotifications(payment.id);
                return (
                  <tr key={payment.id} className="hover:bg-grey-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-grey-900">{payment.user_id}</div>
                      <div className="text-sm text-grey-500">
                        {new Date(payment.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-grey-900">{payment.plan_type}</div>
                      <div className="text-sm text-grey-500 capitalize">{payment.billing_cycle}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-grey-900">
                        {formatCurrency(payment.amount, payment.currency)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-grey-900 capitalize">
                        {payment.payment_method.replace('_', ' ')}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(payment.payment_status)}`}>
                        {getStatusIcon(payment.payment_status)}
                        <span className="ml-1 capitalize">{payment.payment_status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-grey-900">
                        {payment.payment_reference || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {paymentNotifications.some(n => n.notification_type === 'email' && n.status === 'sent') && (
                          <div title="Email sent">
                            <Mail className="h-4 w-4 text-green-500" />
                          </div>
                        )}
                        {paymentNotifications.some(n => n.notification_type === 'sms' && n.status === 'sent') && (
                          <div title="SMS sent">
                            <Smartphone className="h-4 w-4 text-green-500" />
                          </div>
                        )}
                        {paymentNotifications.some(n => n.status === 'failed') && (
                          <div title="Notification failed">
                            <XCircle className="h-4 w-4 text-red-500" />
                          </div>
                        )}
                        {paymentNotifications.length === 0 && (
                          <span className="text-xs text-grey-400">None</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      {payment.payment_status === 'pending' && (
                        <button
                          onClick={() => {
                            setSelectedPayment(payment);
                            setConfirmationDetails({
                              sendEmail: true,
                              sendSMS: false,
                              recipientEmail: '',
                              recipientPhone: '',
                              customMessage: ''
                            });
                            setShowConfirmDialog(true);
                          }}
                          className="text-green-600 hover:text-green-700"
                        >
                          Confirm Payment
                        </button>
                      )}
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {payments.length === 0 && (
            <div className="text-center py-8">
              <CreditCard className="h-12 w-12 text-grey-300 mx-auto mb-4" />
              <p className="text-grey-600">No payment records yet</p>
              <p className="text-sm text-grey-500">Payment records will appear here as they are created</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Payment Modal */}
      {showAddPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4">
            <h3 className="text-lg font-semibold text-grey-900 mb-4">Add Payment Record</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-1">User ID</label>
                <input
                  type="text"
                  value={newPayment.user_id}
                  onChange={(e) => setNewPayment(prev => ({ ...prev, user_id: e.target.value }))}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter user ID"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Plan Type</label>
                  <select
                    value={newPayment.plan_type}
                    onChange={(e) => {
                      const plan = e.target.value;
                      let amount = 9.99;
                      if (plan === 'Pro') amount = 39.99;
                      else if (plan === 'Premium') amount = 199.99;
                      
                      setNewPayment(prev => ({ 
                        ...prev, 
                        plan_type: plan,
                        amount: newPayment.billing_cycle === 'yearly' ? amount * 10 : amount
                      }));
                    }}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Pro">Pro</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Billing Cycle</label>
                  <select
                    value={newPayment.billing_cycle}
                    onChange={(e) => {
                      const cycle = e.target.value;
                      let baseAmount = 9.99;
                      if (newPayment.plan_type === 'Pro') baseAmount = 39.99;
                      else if (newPayment.plan_type === 'Premium') baseAmount = 199.99;
                      
                      setNewPayment(prev => ({ 
                        ...prev, 
                        billing_cycle: cycle,
                        amount: cycle === 'yearly' ? baseAmount * 10 : baseAmount
                      }));
                    }}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Amount (£)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-1">Payment Method</label>
                  <select
                    value={newPayment.payment_method}
                    onChange={(e) => setNewPayment(prev => ({ ...prev, payment_method: e.target.value }))}
                    className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="bank_transfer">Bank Transfer (SWIFT)</option>
                    <option value="credit_card">Credit Card</option>
                    <option value="debit_card">Debit Card</option>
                    <option value="paypal">PayPal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-grey-700 mb-1">Payment Reference</label>
                <input
                  type="text"
                  value={newPayment.payment_reference}
                  onChange={(e) => setNewPayment(prev => ({ ...prev, payment_reference: e.target.value }))}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Transaction ID, bank reference, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-grey-700 mb-1">Notes (Optional)</label>
                <textarea
                  value={newPayment.notes}
                  onChange={(e) => setNewPayment(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Additional notes about this payment..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddPayment(false)}
                className="px-4 py-2 text-grey-700 bg-grey-100 rounded-lg hover:bg-grey-200 transition-colours"
              >
                Cancel
              </button>
              <button
                onClick={createPayment}
                disabled={processing}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colours"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin inline" />
                    Creating...
                  </>
                ) : (
                  'Create Payment Record'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Confirmation Modal */}
      {showConfirmDialog && selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4">
            <h3 className="text-lg font-semibold text-grey-900 mb-4">
              Confirm Payment & Send Notifications
            </h3>
            
            <div className="bg-grey-50 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-grey-900 mb-2">Payment Details</h4>
              <div className="text-sm text-grey-600 space-y-1">
                <p><strong>User:</strong> {selectedPayment.user_id}</p>
                <p><strong>Plan:</strong> {selectedPayment.plan_type} ({selectedPayment.billing_cycle})</p>
                <p><strong>Amount:</strong> {formatCurrency(selectedPayment.amount, selectedPayment.currency)}</p>
                <p><strong>Method:</strong> {selectedPayment.payment_method.replace('_', ' ')}</p>
                {selectedPayment.payment_reference && (
                  <p><strong>Reference:</strong> {selectedPayment.payment_reference}</p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-grey-900 mb-3">Send Confirmation Notifications</h4>
                
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={confirmationDetails.sendEmail}
                      onChange={(e) => setConfirmationDetails(prev => ({ ...prev, sendEmail: e.target.checked }))}
                      className="mr-2"
                    />
                    <Mail className="h-4 w-4 mr-2 text-grey-500" />
                    Send email confirmation
                  </label>

                  {confirmationDetails.sendEmail && (
                    <input
                      type="email"
                      value={confirmationDetails.recipientEmail}
                      onChange={(e) => setConfirmationDetails(prev => ({ ...prev, recipientEmail: e.target.value }))}
                      className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Recipient email address"
                    />
                  )}

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={confirmationDetails.sendSMS}
                      onChange={(e) => setConfirmationDetails(prev => ({ ...prev, sendSMS: e.target.checked }))}
                      className="mr-2"
                    />
                    <Smartphone className="h-4 w-4 mr-2 text-grey-500" />
                    Send SMS confirmation
                  </label>

                  {confirmationDetails.sendSMS && (
                    <input
                      type="tel"
                      value={confirmationDetails.recipientPhone}
                      onChange={(e) => setConfirmationDetails(prev => ({ ...prev, recipientPhone: e.target.value }))}
                      className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Recipient phone number (+44...)"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-grey-700 mb-1">
                  Custom Message (Optional)
                </label>
                <textarea
                  value={confirmationDetails.customMessage}
                  onChange={(e) => setConfirmationDetails(prev => ({ ...prev, customMessage: e.target.value }))}
                  className="w-full px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Add a custom message to include with the confirmation..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className="px-4 py-2 text-grey-700 bg-grey-100 rounded-lg hover:bg-grey-200 transition-colours"
              >
                Cancel
              </button>
              <button
                onClick={confirmPayment}
                disabled={processing || (!confirmationDetails.sendEmail && !confirmationDetails.sendSMS)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colours"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin inline" />
                    Confirming...
                  </>
                ) : (
                  'Confirm Payment & Send Notifications'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
