
import { Paiement } from '@/types/paiement';
import axiosInstance from './axios';

interface PaymentIntent {
  id: string;
  client_secret: string;
}

interface StripeElements {
  clientSecret: string;
  appearance: {
    theme: 'stripe' | 'night' | 'flat';
    variables: {
      colorPrimary: string;
      borderRadius: string;
    };
  };
}

// Initialize a payment intent with the server
export const createPaymentIntent = async (
  payment: Omit<Paiement, 'id' | 'createdAt' | 'status'>
): Promise<PaymentIntent> => {
  try {
    const response = await axiosInstance.post('/paiements', payment);
    return {
      id: response.data.paymentIntentId,
      client_secret: response.data.client_secret || ''
    };
  } catch (error) {
    console.error('Failed to create payment intent:', error);
    throw error;
  }
};

// Configure the Stripe Elements options
export const getStripeElementsOptions = (clientSecret: string): StripeElements => {
  return {
    clientSecret,
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#0066cc', // Sport blue color
        borderRadius: '4px'
      }
    }
  };
};

// Process a direct payment (for testing or simple implementations)
export const processDirectPayment = async (
  payment: Omit<Paiement, 'id' | 'createdAt' | 'status'>
): Promise<Paiement> => {
  try {
    const response = await axiosInstance.post('/paiements/direct', payment);
    return response.data;
  } catch (error) {
    console.error('Failed to process direct payment:', error);
    throw error;
  }
};

// Validate a payment method (credit card, etc.)
export const validatePaymentMethod = (
  cardNumber: string,
  expiryDate: string,
  cvv: string
): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  // Basic credit card validation (for demo purposes)
  if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
    errors.cardNumber = 'Invalid card number';
  }
  
  // Check expiry date format (MM/YY)
  const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
  if (!expiryDate || !expiryRegex.test(expiryDate)) {
    errors.expiryDate = 'Invalid expiry date (use MM/YY format)';
  } else {
    // Check if card is expired
    const [month, year] = expiryDate.split('/');
    const expiryMonth = parseInt(month, 10);
    const expiryYear = parseInt(`20${year}`, 10);
    
    const now = new Date();
    const currentMonth = now.getMonth() + 1; // JavaScript months are 0-indexed
    const currentYear = now.getFullYear();
    
    if (expiryYear < currentYear || (expiryYear === currentYear && expiryMonth < currentMonth)) {
      errors.expiryDate = 'Card has expired';
    }
  }
  
  // Validate CVV (3-4 digits)
  if (!cvv || !/^[0-9]{3,4}$/.test(cvv)) {
    errors.cvv = 'Invalid CVV';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};