
import React from 'react';
import { OrderDetails, MenuItem, PizzaSize, OrderItem } from '../types';
import { User, Hash, CreditCard, Banknote, ReceiptText, PlusCircle, Trash2, ShoppingCart } from 'lucide-react';
import { GST_RATE } from '../constants';

interface OrderFormProps {
  currentMenuItem: MenuItem | null;
  currentSize: PizzaSize | null;
  currentQuantity: number;
  cartItems: OrderItem[];
  customerName: string;
  includeGst: boolean;
  paymentMethod: 'Cash' | 'Online';
  onUpdateCurrentQuantity: (qty: number) => void;
  onUpdateCustomerName: (name: string) => void;
  onUpdateGst: (val: boolean) => void;
  onUpdatePaymentMethod: (method: 'Cash' | 'Online') => void;
  onAddToCart: () => void;
  onRemoveFromCart: (id: string) => void;
  onSubmit: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ 
  currentMenuItem, 
  currentSize, 
  currentQuantity,
  cartItems,
  customerName,
  includeGst,
  paymentMethod,
  onUpdateCurrentQuantity,
  onUpdateCustomerName,
  onUpdateGst,
  onUpdatePaymentMethod,
  onAddToCart,
  onRemoveFromCart,
  onSubmit 
}) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.lineTotal, 0);
  const gst = includeGst ? subtotal * GST_RATE : 0;
  const total = subtotal + gst;

  return (
    <div className="h-full flex flex-col border-l border-slate-800 bg-slate-900 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Item Editor */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <PlusCircle size={18} className="text-amber-500" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">Item Editor</h2>
          </div>

          {!currentMenuItem || !currentSize ? (
            <div className="bg-slate-800/30 border border-dashed border-slate-700 rounded-xl p-6 text-center">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest leading-relaxed">
                Click on a menu item<br/>and select size to edit
              </p>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 pr-2">
                    <div className="text-[10px] text-slate-500 uppercase font-black mb-1">Current Selection</div>
                    <div className="text-blue-400 font-black uppercase text-base leading-tight mb-1">{currentMenuItem.name}</div>
                    <div className="text-amber-500 font-bold text-[10px] uppercase">
                      {currentSize === 'None' ? 'Standard' : `Size: ${currentSize}`} • Rs. {currentMenuItem.prices[currentSize]}
                    </div>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <div className="text-[10px] text-slate-500 uppercase font-black mb-1">Line Total</div>
                    <div className="text-white font-black text-lg">Rs. {currentMenuItem.prices[currentSize]! * currentQuantity}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 flex items-center bg-slate-900 rounded-lg p-1 border border-slate-700">
                    <button 
                      onClick={() => onUpdateCurrentQuantity(Math.max(1, currentQuantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-slate-800 rounded-lg text-slate-400"
                    >-</button>
                    <div className="flex-1 text-center font-black text-white">{currentQuantity}</div>
                    <button 
                      onClick={() => onUpdateCurrentQuantity(currentQuantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-slate-800 rounded-lg text-slate-400"
                    >+</button>
                  </div>
                  <button 
                    onClick={onAddToCart}
                    className="flex-[1.5] py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-black text-[10px] rounded-lg uppercase tracking-widest shadow-xl transition-all active:scale-95"
                  >
                    Add to Order
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Order Basket */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} className="text-amber-500" />
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">Order Basket</h2>
            </div>
            <span className="text-[10px] bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded text-amber-500 font-black">{cartItems.length} ITEMS</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="h-40 flex flex-col items-center justify-center text-slate-700 border border-dashed border-slate-800 rounded-xl bg-slate-900/50">
              <ReceiptText size={24} className="mb-2 opacity-10" />
              <p className="text-[9px] uppercase font-black tracking-[0.2em] text-slate-600">Basket is empty</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.cartItemId} className="group bg-slate-800/40 border border-slate-800 hover:border-slate-700 p-3 rounded-xl flex justify-between items-center transition-all animate-in slide-in-from-right-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white font-bold text-xs uppercase truncate max-w-[120px]">{item.menuItem.name}</span>
                      {item.size !== 'None' && (
                        <span className="text-[9px] font-black bg-slate-700 text-amber-500 px-1.5 py-0.5 rounded">{item.size}</span>
                      )}
                    </div>
                    <div className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">
                      {item.quantity} x Rs. {item.menuItem.prices[item.size]}
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <span className="text-white font-black text-sm">Rs. {item.lineTotal}</span>
                    <button 
                      onClick={() => onRemoveFromCart(item.cartItemId)}
                      className="text-slate-600 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment & Customer */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-2">
              <User size={12} /> Customer Info
            </label>
            <input 
              type="text"
              placeholder="Guest Customer"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors uppercase font-bold"
              value={customerName}
              onChange={(e) => onUpdateCustomerName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onUpdatePaymentMethod('Cash')}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                paymentMethod === 'Cash' ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 bg-slate-800/40 hover:bg-slate-800'
              }`}
            >
              <Banknote size={16} className={paymentMethod === 'Cash' ? 'text-amber-500' : 'text-slate-600'} />
              <span className={`font-black text-[10px] uppercase tracking-widest ${paymentMethod === 'Cash' ? 'text-white' : 'text-slate-500'}`}>Cash</span>
            </button>
            <button 
              onClick={() => onUpdatePaymentMethod('Online')}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                paymentMethod === 'Online' ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 bg-slate-800/40 hover:bg-slate-800'
              }`}
            >
              <CreditCard size={16} className={paymentMethod === 'Online' ? 'text-amber-500' : 'text-slate-600'} />
              <span className={`font-black text-[10px] uppercase tracking-widest ${paymentMethod === 'Online' ? 'text-white' : 'text-slate-500'}`}>Online</span>
            </button>
          </div>

          <div 
            onClick={() => onUpdateGst(!includeGst)}
            className="flex items-center justify-between bg-slate-800/50 p-3 rounded-xl border border-slate-800 cursor-pointer hover:bg-slate-800 transition-all"
          >
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Include 16% GST</span>
            <div className={`w-10 h-5 rounded-full transition-colors relative ${includeGst ? 'bg-amber-500' : 'bg-slate-700'}`}>
              <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${includeGst ? 'left-5' : 'left-1'}`} />
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-900 border-t border-slate-800 shadow-2xl space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-slate-500 uppercase font-black">
            <span>Basket Subtotal</span>
            <span>Rs. {subtotal.toFixed(2)}</span>
          </div>
          {includeGst && (
            <div className="flex justify-between text-[10px] text-slate-500 uppercase font-black">
              <span>GST Amount</span>
              <span>Rs. {gst.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-white font-black text-2xl pt-2 mt-1 border-t border-slate-800">
            <span className="uppercase text-[10px] self-center tracking-[0.2em] text-slate-400">Net Total</span>
            <span className="text-amber-500">Rs. {total.toFixed(2)}</span>
          </div>
        </div>
        
        <button 
          onClick={onSubmit}
          disabled={cartItems.length === 0 || !customerName}
          className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-700 disabled:cursor-not-allowed text-slate-900 font-black text-lg rounded-xl transition-all uppercase tracking-[0.2em] shadow-lg active:scale-[0.98]"
        >
          Print Receipt
        </button>
      </div>
    </div>
  );
};

export default OrderForm;
