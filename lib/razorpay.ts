// lib/razorpay.ts
import Razorpay from 'razorpay';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: any) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: Record<string, string>;
  theme: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

export class RazorpayPayment {
  private razorpay: any;
  private key: string;

  constructor(key: string) {
    this.key = key;
    if (typeof window !== 'undefined') {
      this.loadScript();
    }
  }

  private loadScript() {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => {
        resolve(true);
      };
      script.onerror = () => {
        reject(new Error('Failed to load Razorpay script'));
      };
      document.body.appendChild(script);
    });
  }

  async initializePayment(options: Partial<RazorpayOptions>) {
    await this.loadScript();

    const fullOptions: RazorpayOptions = {
      key: this.key,
      amount: options.amount || 0,
      currency: options.currency || 'INR',
      name: options.name || 'Your Company',
      description: options.description || 'Payment',
      order_id: options.order_id || '',
      handler: options.handler || (() => {}),
      prefill: options.prefill || {
        name: '',
        email: '',
        contact: '',
      },
      notes: options.notes || {},
      theme: options.theme || {
        color: '#4F46E5',
      },
      modal: options.modal,
    };

    this.razorpay = new window.Razorpay(fullOptions);
    return this.razorpay;
  }

  open() {
    if (this.razorpay) {
      this.razorpay.open();
    }
  }

  close() {
    if (this.razorpay) {
      this.razorpay.close();
    }
  }
}

// Initialize with your test key
export const razorpay = new RazorpayPayment('rzp_test_KUZJo0DpTAVVhQ');