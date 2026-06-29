
import React, { useState } from 'react';
import { AppScreen, MenuItem, PizzaSize, OrderDetails, OrderItem } from './types';
import { MENU_ITEMS, GST_RATE } from './constants';
import Header from './components/Header';
import PizzaCard from './components/PizzaCard';
import OrderForm from './components/OrderForm';
import ReceiptPreview from './components/ReceiptPreview';
import LoginScreen from './components/LoginScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.LOGIN);
  
  // Current Selection (Editor)
  const [currentMenuItem, setCurrentMenuItem] = useState<MenuItem | null>(null);
  const [currentSize, setCurrentSize] = useState<PizzaSize | null>(null);
  const [currentQuantity, setCurrentQuantity] = useState<number>(1);
  
  // Persistent Order State (Cart)
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [customerName, setCustomerName] = useState<string>('GUEST CUSTOMER');
  const [includeGst, setIncludeGst] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Online'>('Cash');
  
  const [finalOrder, setFinalOrder] = useState<OrderDetails | null>(null);

  // Filter menu items by category
  const specialPizzas = MENU_ITEMS.filter(i => i.category === 'SPECIAL');
  const regularPizzas = MENU_ITEMS.filter(i => i.category === 'REGULAR');
  const addons = MENU_ITEMS.filter(i => i.category === 'ADDON');

  // Handle clicking a menu card
  const handleSelectItem = (item: MenuItem, size: PizzaSize) => {
    setCurrentMenuItem(item);
    setCurrentSize(size);
    if (currentMenuItem?.id !== item.id) {
      setCurrentQuantity(1);
    }
  };

  // Add current selection to the persistent cart
  const handleAddToCart = () => {
    if (!currentMenuItem || !currentSize) return;

    const newItem: OrderItem = {
      cartItemId: `item-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      menuItem: currentMenuItem,
      size: currentSize,
      quantity: currentQuantity,
      lineTotal: (currentMenuItem.prices[currentSize] || 0) * currentQuantity
    };

    setCartItems(prev => [...prev, newItem]);
    setCurrentQuantity(1);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== id));
  };

  // Handle Print Bill
  const handleSubmitOrder = () => {
    if (cartItems.length === 0 || !customerName) return;

    const subtotal = cartItems.reduce((acc, item) => acc + item.lineTotal, 0);
    const gst = includeGst ? subtotal * GST_RATE : 0;
    const total = subtotal + gst;

    const order: OrderDetails = {
      items: [...cartItems],
      customerName,
      includeGst,
      paymentMethod,
      orderId: `NP-${Math.floor(Math.random() * 90000) + 10000}`,
      timestamp: new Date().toISOString(),
      subtotal,
      gst,
      total
    };

    setFinalOrder(order);
    setScreen(AppScreen.RECEIPT);
  };

  const resetAll = () => {
    setCurrentMenuItem(null);
    setCurrentSize(null);
    setCurrentQuantity(1);
    setCartItems([]);
    setCustomerName('GUEST CUSTOMER');
    setIncludeGst(false);
    setPaymentMethod('Cash');
  };

  if (screen === AppScreen.LOGIN) {
    return <LoginScreen onLogin={() => setScreen(AppScreen.POS)} />;
  }

  if (screen === AppScreen.RECEIPT && finalOrder) {
    return (
      <ReceiptPreview 
        order={finalOrder} 
        onBack={() => {
          setScreen(AppScreen.POS);
          resetAll();
        }} 
      />
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-200 overflow-hidden">
      <Header onLogout={() => setScreen(AppScreen.LOGIN)} />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Left Panel: Clean 3-Column Layout */}
        <section className="flex-1 p-4 lg:p-6 overflow-hidden bg-slate-950 flex flex-col">
          <div className="max-w-[1400px] w-full mx-auto space-y-6 h-full flex flex-col overflow-y-auto pr-2 scroll-smooth">
            
            {/* Special Selection - 3 per row */}
            <div className="space-y-3 shrink-0">
              <div className="flex items-center gap-2">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500">Premium Selection</h3>
                <div className="h-[1px] flex-1 bg-slate-800/50" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {specialPizzas.map(item => (
                  <div key={item.id} className="h-full">
                    <PizzaCard 
                      item={item} 
                      selectedSize={currentMenuItem?.id === item.id ? currentSize : null}
                      isSelected={currentMenuItem?.id === item.id}
                      onSelect={handleSelectItem}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Regular Classics - 3 per row */}
            <div className="space-y-3 shrink-0">
              <div className="flex items-center gap-2">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Regular Classics</h3>
                <div className="h-[1px] flex-1 bg-slate-800/50" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regularPizzas.map(item => (
                  <div key={item.id} className="h-full">
                    <PizzaCard 
                      item={item} 
                      selectedSize={currentMenuItem?.id === item.id ? currentSize : null}
                      isSelected={currentMenuItem?.id === item.id}
                      onSelect={handleSelectItem}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Addons Section - Single Row or Grid */}
            <div className="space-y-3 shrink-0 pb-10">
              <div className="flex items-center gap-2">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Sides & Extras</h3>
                <div className="h-[1px] flex-1 bg-slate-800/50" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {addons.map(item => (
                  <div key={item.id} className="h-full">
                    <PizzaCard 
                      item={item} 
                      selectedSize={currentMenuItem?.id === item.id ? currentSize : null}
                      isSelected={currentMenuItem?.id === item.id}
                      onSelect={handleSelectItem}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Right Panel: Order Basket */}
        <aside className="w-full max-w-sm bg-slate-900 shadow-2xl z-40 border-l border-slate-800">
          <OrderForm 
            currentMenuItem={currentMenuItem}
            currentSize={currentSize}
            currentQuantity={currentQuantity}
            cartItems={cartItems}
            customerName={customerName}
            includeGst={includeGst}
            paymentMethod={paymentMethod}
            onUpdateCurrentQuantity={setCurrentQuantity}
            onUpdateCustomerName={setCustomerName}
            onUpdateGst={setIncludeGst}
            onUpdatePaymentMethod={setPaymentMethod}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onSubmit={handleSubmitOrder}
          />
        </aside>
      </main>
    </div>
  );
};

export default App;
