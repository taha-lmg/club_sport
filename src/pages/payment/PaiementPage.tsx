import { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, CreditCard, Plus, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Paiement, PAYMENT_OPTIONS, PaymentFormData } from '@/types/paiement';
import {  
  createPaiement, 
  getPaiementsByUser, 
  getAllPaiements, 
  updatePaiement 
} from '@/services/paiementService';
import { validatePaymentMethod, processDirectPayment } from '@/services/stripeService';

const PaiementPage = () => {
  const { authState, isAdmin } = useAuth();
  const [payments, setPayments] = useState<Paiement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentErrors, setPaymentErrors] = useState<Record<string, string>>({});
  
  useEffect(() => {
    fetchPayments();
  }, [authState.user?.id, isAdmin]);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Use real API calls instead of mock data
      let data: Paiement[];
      
      if (isAdmin()) {
        // Admins see all payments
        data = await getAllPaiements();
      } else if (authState.user?.id) {
        // Regular users see only their payments
        data = await getPaiementsByUser(authState.user.id);
      } else {
        data = [];
      }
      
      setPayments(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch payments:', err);
      setError('Failed to load payment data');
      setLoading(false);
    }
  };

  const handleMakePayment = () => {
    setShowPaymentForm(true);
    setPaymentErrors({});
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'COMPLETED':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>;
      case 'PENDING':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
      case 'FAILED':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Payment form component
  const PaymentForm = () => {
    const [paymentDetails, setPaymentDetails] = useState<PaymentFormData>({
      cardName: '',
      cardNumber: '',
      expiry: '',
      cvv: '',
      amount: 0,
      description: '',
      type: 'SUBSCRIPTION'
    });
    
    // Handle payment option change
    const handlePaymentOptionChange = (optionId: string) => {
      const selectedOption = PAYMENT_OPTIONS.find(option => option.id === optionId);
      
      if (selectedOption) {
        setPaymentDetails({
          ...paymentDetails,
          description: selectedOption.name,
          amount: selectedOption.amount,
          type: selectedOption.type
        });
      }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setProcessingPayment(true);
      setPaymentErrors({});
      
      // Validate payment method (card details)
      const validation = validatePaymentMethod(
        paymentDetails.cardNumber,
        paymentDetails.expiry,
        paymentDetails.cvv
      );
      
      if (!validation.isValid) {
        setPaymentErrors(validation.errors);
        setProcessingPayment(false);
        return;
      }
      
      try {
        // Create payment object to send to API
        const paymentData = {
          userId: authState.user?.id || 0,
          userName: authState.user?.name || '',
          amount: paymentDetails.amount,
          type: paymentDetails.type,
          description: paymentDetails.description
        };
        
        // Process the payment directly (for simplicity)
        const newPayment = await processDirectPayment(paymentData);
        
        // Add the new payment to the list
        setPayments([newPayment, ...payments]);
        
        // Reset form and state
        setProcessingPayment(false);
        setShowPaymentForm(false);
        
        // Show success message
        alert('Payment processed successfully!');
      } catch (error) {
        console.error('Payment processing failed:', error);
        setProcessingPayment(false);
        setPaymentErrors({
          general: 'Payment processing failed. Please try again.'
        });
      }
    };
    
    return (
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Make a Payment</CardTitle>
        </CardHeader>
        <CardContent>
          {paymentErrors.general && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex items-center">
              <AlertCircle className="h-4 w-4 mr-2" />
              {paymentErrors.general}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="paymentOption" className="text-sm font-medium">Payment For</label>
                <select 
                  id="paymentOption"
                  className="w-full p-2 border rounded-md"
                  value={PAYMENT_OPTIONS.find(option => option.name === paymentDetails.description)?.id || ''}
                  onChange={(e) => handlePaymentOptionChange(e.target.value)}
                  required
                >
                  <option value="">Select payment type</option>
                  {PAYMENT_OPTIONS.map(option => (
                    <option key={option.id} value={option.id}>
                      {option.name} (€{option.amount})
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="amount" className="text-sm font-medium">Amount (€)</label>
                <input 
                  type="number"
                  id="amount"
                  className="w-full p-2 border rounded-md"
                  value={paymentDetails.amount}
                  onChange={(e) => setPaymentDetails({...paymentDetails, amount: Number(e.target.value)})}
                  required
                  readOnly
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="cardName" className="text-sm font-medium">Name on Card</label>
                <input 
                  type="text"
                  id="cardName"
                  className="w-full p-2 border rounded-md"
                  value={paymentDetails.cardName}
                  onChange={(e) => setPaymentDetails({...paymentDetails, cardName: e.target.value})}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="cardNumber" className="text-sm font-medium">Card Number</label>
                <input 
                  type="text"
                  id="cardNumber"
                  className={`w-full p-2 border rounded-md ${paymentErrors.cardNumber ? 'border-red-500' : ''}`}
                  value={paymentDetails.cardNumber}
                  onChange={(e) => setPaymentDetails({...paymentDetails, cardNumber: e.target.value})}
                  placeholder="•••• •••• •••• ••••"
                  required
                />
                {paymentErrors.cardNumber && (
                  <p className="text-red-500 text-xs">{paymentErrors.cardNumber}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="expiry" className="text-sm font-medium">Expiry Date</label>
                <input 
                  type="text"
                  id="expiry"
                  className={`w-full p-2 border rounded-md ${paymentErrors.expiryDate ? 'border-red-500' : ''}`}
                  value={paymentDetails.expiry}
                  onChange={(e) => setPaymentDetails({...paymentDetails, expiry: e.target.value})}
                  placeholder="MM/YY"
                  required
                />
                {paymentErrors.expiryDate && (
                  <p className="text-red-500 text-xs">{paymentErrors.expiryDate}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="cvv" className="text-sm font-medium">CVV</label>
                <input 
                  type="text"
                  id="cvv"
                  className={`w-full p-2 border rounded-md ${paymentErrors.cvv ? 'border-red-500' : ''}`}
                  value={paymentDetails.cvv}
                  onChange={(e) => setPaymentDetails({...paymentDetails, cvv: e.target.value})}
                  placeholder="•••"
                  required
                />
                {paymentErrors.cvv && (
                  <p className="text-red-500 text-xs">{paymentErrors.cvv}</p>
                )}
              </div>
            </div>
            
            <div className="flex justify-end space-x-2 pt-4">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => setShowPaymentForm(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-sport-blue hover:bg-blue-600"
                disabled={processingPayment}
              >
                {processingPayment ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Pay Now
                  </div>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <MainLayout title="Payments">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Payments">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Payment History</h2>
        {!isAdmin() && !showPaymentForm && (
          <Button 
            className="bg-sport-blue hover:bg-blue-600"
            onClick={handleMakePayment}
          >
            <Plus className="h-4 w-4 mr-2" />
            Make Payment
          </Button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 flex items-center">
          <AlertCircle className="h-4 w-4 mr-2" />
          {error}
        </div>
      )}
      
      {showPaymentForm && <PaymentForm />}
      
      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-sport-green" />
              {isAdmin() ? 'All Payments' : 'Your Payments'}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <PaymentsTable payments={payments} getStatusBadge={getStatusBadge} isAdmin={isAdmin()} />
            </TabsContent>
            
            <TabsContent value="completed">
              <PaymentsTable 
                payments={payments.filter(p => p.status === 'COMPLETED')} 
                getStatusBadge={getStatusBadge}
                isAdmin={isAdmin()} 
              />
            </TabsContent>
            
            <TabsContent value="pending">
              <PaymentsTable 
                payments={payments.filter(p => p.status === 'PENDING')} 
                getStatusBadge={getStatusBadge}
                isAdmin={isAdmin()} 
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

interface PaymentsTableProps {
  payments: Paiement[];
  getStatusBadge: (status: string) => JSX.Element;
  isAdmin: boolean;
}

const PaymentsTable = ({ payments, getStatusBadge, isAdmin }: PaymentsTableProps) => {
  if (payments.length === 0) {
    return <div className="text-center py-6 text-gray-500">No payments found</div>;
  }
  
  return (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            {isAdmin && <TableHead>User</TableHead>}
            <TableHead>Description</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.id}>
              {isAdmin && (
                <TableCell className="font-medium">{payment.userName || `User ${payment.userId}`}</TableCell>
              )}
              <TableCell>{payment.description}</TableCell>
              <TableCell>{new Date(payment.createdAt).toLocaleDateString()}</TableCell>
              <TableCell className="font-bold">€{payment.amount}</TableCell>
              <TableCell>{getStatusBadge(payment.status)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default PaiementPage;