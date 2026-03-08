import React, { useState } from 'react'; // FIXED: Removed 'useEffect' to solve the linting error

function App() {
  // --- STATE MANAGEMENT ---
  const [view, setView] = useState('auth'); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [cart, setCart] = useState([]);
  
  // Checkout Info State
  const [customerName, setCustomerName] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [paymentMode, setPaymentMode] = useState('Credit Card');

  // Filter States 
  const [filterBrand, setFilterBrand] = useState('All');
  const [filterPrice, setFilterPrice] = useState(3000);

  const [products] = useState([
    { id: 1, name: "Stratocaster", brand: "Fender", category: "GUITAR SECTION", sub: "Electric", price: 599 },
    { id: 2, name: "P-125", brand: "Yamaha", category: "PIANO SECTION", sub: "Digital", price: 650 },
    { id: 3, name: "Les Paul", brand: "Gibson", category: "GUITAR SECTION", sub: "Electric", price: 2400 },
    { id: 4, name: "Montage", brand: "Yamaha", category: "PIANO SECTION", sub: "Synthesizer", price: 2999 },
  ]);

  // --- STYLING OBJECTS ---
  const styles = {
    page: { backgroundColor: '#E3F2FD', textAlign: 'center', minHeight: '100vh', padding: '20px', fontFamily: 'Arial' },
    mainCat: { fontWeight: 'bold', fontSize: '2rem', color: '#0D47A1', marginBottom: '5px' },
    subCat: { fontStyle: 'italic', fontSize: '1.1rem', color: '#1565C0', marginBottom: '20px' },
    card: { border: '2px solid #2196F3', backgroundColor: 'white', padding: '20px', margin: '10px', borderRadius: '8px', display: 'inline-block', width: '250px', verticalAlign: 'top' },
    button: { backgroundColor: '#1976D2', color: 'white', border: 'none', padding: '10px 15px', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px', margin: '5px' },
    input: { padding: '10px', margin: '10px', width: '85%', maxWidth: '300px', borderRadius: '4px', border: '1px solid #90CAF9' }
  };

  // --- LOGIC FUNCTIONS ---
  const handleAuth = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setView('shop'); 
    localStorage.setItem('token', 'mock-jwt-123'); // Requirement: JWT for auth 
    alert(isRegistering ? "Account Created!" : "Logged In Successfully!");
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  const handlePlaceOrder = () => {
    if (!customerName || !billingAddress) {
      alert("Please enter Customer Name and Billing Address.");
      return;
    }

    // Date Logic: Current Date + 2 Days
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2);
    const dateString = deliveryDate.toDateString();

    alert(`Order Placed Successfully!\n\nCustomer: ${customerName}\nPayment: ${paymentMode}\nEstimated Delivery: ${dateString}`);
    
    // Reset Cart and Form
    setCart([]);
    setCustomerName('');
    setBillingAddress('');
    setView('shop');
  };

  const filteredProducts = products.filter(p => 
    (filterBrand === 'All' || p.brand === filterBrand) && p.price <= Number(filterPrice)
  );

  // --- UI RENDERING ---

  // Header Component (Displayed on ALL Pages)
  const SiteHeader = () => (
    <header>
      <h1 style={styles.mainCat}>SHOPENASE: MUSICAL INSTRUMENTS</h1>
      <p style={styles.subCat}>*Premium gear for professionals*</p>
    </header>
  );

  // 1. LOGIN / REGISTER PAGE 
  if (!isLoggedIn) {
    return (
      <div style={styles.page}>
        <SiteHeader />
        <h2 style={{ fontWeight: 'bold' }}>{isRegistering ? "CREATE ACCOUNT" : "USER LOGIN"}</h2>
        <form onSubmit={handleAuth} style={{ backgroundColor: 'white', padding: '40px', display: 'inline-block', borderRadius: '8px', border: '1px solid #2196F3', marginTop: '20px' }}>
          <input type="email" placeholder="Email Address" required style={styles.input} /><br/>
          <input type="password" placeholder="Password" required style={styles.input} /><br/>
          <button type="submit" style={styles.button}>{isRegistering ? "SIGN UP" : "LOGIN"}</button>
          <p onClick={() => setIsRegistering(!isRegistering)} style={{ cursor: 'pointer', color: '#1565C0', fontStyle: 'italic', marginTop: '15px' }}>
            {isRegistering ? "Already have an account? Login" : "No account? Create one"}
          </p>
        </form>
      </div>
    );
  }

  // 2. SHOPPING & CART PAGES
  return (
    <div style={styles.page}>
      <SiteHeader />

      <nav style={{ marginBottom: '30px', borderBottom: '1px solid #1565C0', paddingBottom: '15px' }}>
        <button onClick={() => setView('shop')} style={styles.button}>SHOP</button>
        <button onClick={() => setView('cart')} style={{ ...styles.button, backgroundColor: '#0D47A1' }}>CART ({cart.length})</button>
        <button onClick={() => { setIsLoggedIn(false); setView('auth'); }} style={{ ...styles.button, backgroundColor: '#d32f2f' }}>LOGOUT</button>
      </nav>

      {view === 'shop' ? (
        <div>
          <div style={{ backgroundColor: 'white', padding: '15px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #90CAF9' }}>
            <span style={{ fontWeight: 'bold' }}>FILTER BY BRAND: </span>
            <select value={filterBrand} onChange={(e) => setFilterBrand(e.target.value)} style={{ marginRight: '20px', padding: '5px' }}>
              <option value="All">All Brands</option>
              <option value="Fender">Fender</option>
              <option value="Yamaha">Yamaha</option>
              <option value="Gibson">Gibson</option>
            </select>

            <span style={{ fontWeight: 'bold' }}>MAX PRICE: </span>
            <input 
                type="range" 
                min="500" 
                max="3000" 
                step="100"
                value={filterPrice} 
                onChange={(e) => setFilterPrice(e.target.value)} 
            />
            <span style={{ fontWeight: 'bold' }}> ${filterPrice}</span>
          </div>

          <h2 style={{ fontWeight: 'bold', color: '#0D47A1' }}>INSTRUMENT CATALOG</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            {filteredProducts.map((prod) => (
              <div key={prod.id} style={styles.card}>
                <h3 style={{ fontWeight: 'bold' }}>{prod.category}</h3>
                <p style={{ fontStyle: 'italic' }}>*{prod.brand}*</p>
                <p><strong>{prod.name}</strong></p>
                <p style={{ color: '#1565C0', fontWeight: 'bold' }}>${prod.price}</p>
                <button onClick={() => addToCart(prod)} style={styles.button}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* CART & BILLING VIEW */
        <div>
          <h2 style={{ fontWeight: 'bold', color: '#0D47A1' }}>BILLING & CHECKOUT</h2>
          <div style={{ backgroundColor: 'white', padding: '20px', display: 'inline-block', borderRadius: '8px', minWidth: '350px' }}>
            {cart.length === 0 ? (
              <p style={{ fontStyle: 'italic' }}>*Your cart is currently empty*</p>
            ) : (
              <>
                <div style={{ textAlign: 'left', marginBottom: '20px' }}>
                  <h4 style={{ fontWeight: 'bold' }}>Order Summary:</h4>
                  {cart.map((item, index) => (
                    <div key={index} style={{ borderBottom: '1px solid #E3F2FD', padding: '5px 0' }}>
                      <span style={{ fontStyle: 'italic' }}>{item.name}</span> - <strong>${item.price}</strong>
                    </div>
                  ))}
                  <h3 style={{ fontWeight: 'bold', marginTop: '10px' }}>Total: ${cart.reduce((s, i) => s + i.price, 0)}</h3>
                </div>

                <hr />

                <div style={{ marginTop: '20px' }}>
                  <h4 style={{ fontWeight: 'bold' }}>Customer Details:</h4>
                  <input 
                    type="text" 
                    placeholder="Enter Customer Name" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    style={styles.input} 
                  /><br/>
                  <input 
                    type="text" 
                    placeholder="Enter Billing Address" 
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    style={styles.input} 
                  /><br/>
                  <select 
                    value={paymentMode} 
                    onChange={(e) => setPaymentMode(e.target.value)}
                    style={styles.input}
                  >
                    <option value="Credit Card">Credit Card</option>
                    <option value="PayPal">PayPal</option>
                    <option value="UPI">UPI / GPay</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                  </select><br/>
                  
                  <button onClick={handlePlaceOrder} style={{ ...styles.button, backgroundColor: '#2E7D32', marginTop: '10px', width: '90%' }}>
                    PLACE ORDER
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;