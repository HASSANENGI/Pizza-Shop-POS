
import React from 'react';
import { OrderDetails } from '../types';
import { ArrowLeft, Printer } from 'lucide-react';

interface ReceiptPreviewProps {
  order: OrderDetails;
  onBack: () => void;
}

const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({ order, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center py-12 px-4 overflow-y-auto">
      <div className="flex gap-4 mb-8 w-full max-sm:max-w-xs max-w-sm justify-between no-print">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors font-black text-xs uppercase tracking-widest"
        >
          <ArrowLeft size={16} />
          Back to Terminal
        </button>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-2 bg-amber-500 text-slate-900 font-black rounded-lg hover:bg-amber-400 transition-colors text-xs shadow-lg uppercase tracking-widest"
        >
          <Printer size={16} />
          Print Bill
        </button>
      </div>

      <div className="receipt-font bg-white text-black p-6 w-full max-w-[320px] shadow-2xl border border-slate-300 mx-auto print:shadow-none print:border-none">
        
        <div className="text-center mb-4">
          <h1 className="text-xl font-black uppercase tracking-tighter mb-1">Restaurant POS System</h1>
          <p className="text-[11px] font-bold uppercase tracking-widest border-b border-black pb-2 mb-2">Contact us to buy</p>
          <div className="space-y-0.5 text-[9px] font-medium opacity-80 uppercase">
            <p>All over Pakistan</p>
            <p>PH: 03351647331</p>
          </div>
        </div>

        <div className="space-y-1 text-[10px] py-3 border-t border-b border-black mb-4 uppercase">
          <div className="flex justify-between">
            <span className="font-bold">Bill ID:</span>
            <span>{order.orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">Date:</span>
            <span>{new Date(order.timestamp).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">Time:</span>
            <span>{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="flex justify-between border-t border-dashed border-black mt-2 pt-2">
            <span className="font-bold">Customer:</span>
            <span className="font-bold">{order.customerName}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-[10px] font-black border-b border-black pb-1 mb-2 uppercase italic">
            <span>Description</span>
            <span>Line Total</span>
          </div>
          
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.cartItemId} className="text-[11px] leading-tight uppercase">
                <div className="flex justify-between items-start">
                  <span className="font-bold pr-2">
                    {item.menuItem.name} {item.size !== 'None' ? `(${item.size})` : ''}
                  </span>
                  <span className="font-bold whitespace-nowrap">
                    {item.lineTotal.toFixed(2)}
                  </span>
                </div>
                <div className="text-[9px] mt-0.5 italic opacity-80">
                  {item.quantity} x {item.menuItem.prices[item.size]?.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-dashed border-black my-4"></div>

        <div className="space-y-1 text-xs uppercase">
          <div className="flex justify-between text-[10px]">
            <span>Subtotal:</span>
            <span className="font-bold">{order.subtotal.toFixed(2)}</span>
          </div>
          {order.includeGst && (
            <div className="flex justify-between text-[10px]">
              <span>GST (16%):</span>
              <span className="font-bold">{order.gst.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-black pt-2 mt-2 border-t-2 border-black tracking-tighter">
            <span>Net Amount:</span>
            <span>Rs. {order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-dashed border-black text-[10px] uppercase">
          <div className="flex justify-between">
            <span className="font-bold">Payment Method:</span>
            <span>{order.paymentMethod}</span>
          </div>
        </div>

        <div className="text-center mt-8 space-y-2 border-t border-black pt-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em]">Thank you for your order!</p>
          <div className="flex justify-center pt-2">
            <div className="w-full h-[1px] bg-black opacity-20" />
          </div>
          <p className="text-[7px] uppercase tracking-tighter opacity-50 pt-1 font-bold">
            Powered by Hashmat ERP System
          </p>
        </div>
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background-color: white !important;
          }
          .receipt-font {
            box-shadow: none !important;
            border: none !important;
            width: 100% !important;
            max-width: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ReceiptPreview;
