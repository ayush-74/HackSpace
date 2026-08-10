import { useState } from 'react';
import { Crown, Check, ShieldCheck, Loader2 } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';
import { PaymentAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const RAZORPAY_SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT_SRC;
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error('Could not load Razorpay checkout.'));
    document.body.appendChild(script);
  });
}

const perks = [
  'Download every study Note uploaded by the HackSpace team',
  'New notes unlocked automatically as admins publish them',
  'One-time payment — lifetime access, no subscription',
];

export default function PremiumModal({ open, onClose, onSuccess }) {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const [paying, setPaying] = useState(false);

  const startCheckout = async () => {
    setPaying(true);
    try {
      await loadRazorpayScript();

      const { data: order } = await PaymentAPI.createOrder();

      const rzp = new window.Razorpay({
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: 'AlgoTracker',
        description: 'Premium — unlock all Notes',
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: { color: '#10B981' },
        handler: async (response) => {
          setPaying(true);
          try {
            await PaymentAPI.verify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            await refreshUser();
            toast.success('Payment successful — Premium unlocked!');
            onSuccess?.();
            onClose?.();
          } catch (err) {
            toast.error(err.response?.data?.message || 'Payment verification failed.');
          } finally {
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      });

      rzp.on('payment.failed', () => {
        toast.error('Payment failed. Please try again.');
        setPaying(false);
      });

      rzp.open();
      // Razorpay now owns its own overlay — release our button's spinner.
      setPaying(false);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        (typeof err.response?.data === 'string' ? err.response.data : null) ||
        err.message ||
        'Could not start checkout.'
      );
      setPaying(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Upgrade to Premium">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-12 h-12 rounded-2xl bg-amber-500/15 flex items-center justify-center shrink-0">
          <Crown size={22} className="text-amber-500" />
        </span>
        <div>
          <p className="font-semibold">Unlock all Notes</p>
          <p className="text-xs text-secondary">Paid once, yours forever.</p>
        </div>
      </div>

      <ul className="space-y-2 mb-5">
        {perks.map((p) => (
          <li key={p} className="flex items-start gap-2 text-sm text-secondary">
            <Check size={15} className="text-emerald mt-0.5 shrink-0" />
            {p}
          </li>
        ))}
      </ul>

      <div className="surface border rounded-2xl p-4 mb-5 flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="text-2xl font-bold">₹199</p>
          <p className="text-xs text-secondary">One-time payment · INR</p>
        </div>
        <ShieldCheck size={22} className="text-emerald" />
      </div>

      <Button onClick={startCheckout} loading={paying} className="w-full" size="md">
        {paying ? 'Opening secure checkout…' : 'Pay ₹199 with Razorpay'}
      </Button>
      <p className="text-[11px] text-secondary text-center mt-3">
        Payments are processed securely by Razorpay. HackSpace never sees your card details.
      </p>
    </Modal>
  );
}
