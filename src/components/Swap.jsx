import { useState, useEffect } from "react";

function Swap({ onClose, onTransactionComplete }) {
  const [fromToken, setFromToken] = useState("ETH");
  const [toToken, setToToken] = useState("USDC");
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: form, 2: confirmation, 3: processing, 4: success
  const [error, setError] = useState("");
  const [slippage, setSlippage] = useState(1.5);
  const [showSettings, setShowSettings] = useState(false);

  const tokens = [
    { symbol: "ETH", name: "Ethereum", balance: "2.4817", value: "₹6,99,183", color: "#627eea", decimals: 18 },
    { symbol: "USDC", name: "USD Coin", balance: "1,200", value: "₹1,01,400", color: "#2775CA", decimals: 6 },
    { symbol: "LINK", name: "Chainlink", balance: "84.50", value: "₹1,14,244", color: "#2A5ADA", decimals: 18 },
    { symbol: "UNI", name: "Uniswap", balance: "32.10", value: "₹16,329", color: "#FF007A", decimals: 18 },
    { symbol: "AAVE", name: "Aave", balance: "5.80", value: "₹53,911", color: "#B6509E", decimals: 18 },
    { symbol: "WBTC", name: "Wrapped Bitcoin", balance: "0.025", value: "₹10,72,500", color: "#F7931A", decimals: 8 },
  ];

  // Mock exchange rates (in INR for simplicity)
  const exchangeRates = {
    "ETH-USDC": 281740,
    "USDC-ETH": 1/281740,
    "ETH-LINK": 3333.5,
    "LINK-ETH": 1/3333.5,
    "ETH-UNI": 42700,
    "UNI-ETH": 1/42700,
    "ETH-AAVE": 120500,
    "AAVE-ETH": 1/120500,
    "ETH-WBTC": 0.000089,
    "WBTC-ETH": 11235,
    "USDC-LINK": 84.5,
    "LINK-USDC": 1/84.5,
    "USDC-UNI": 26.7,
    "UNI-USDC": 1/26.7,
    "USDC-AAVE": 75.2,
    "AAVE-USDC": 1/75.2,
    "USDC-WBTC": 0.0000012,
    "WBTC-USDC": 833333,
  };

  const currentFromToken = tokens.find(t => t.symbol === fromToken);
  const currentToToken = tokens.find(t => t.symbol === toToken);

  useEffect(() => {
    if (fromAmount && fromToken && toToken) {
      calculateToAmount();
    } else {
      setToAmount("");
    }
  }, [fromAmount, fromToken, toToken]);

  function calculateToAmount() {
    const rateKey = `${fromToken}-${toToken}`;
    const rate = exchangeRates[rateKey];
    
    if (rate) {
      const calculated = (parseFloat(fromAmount) * rate * 0.997).toFixed(6); // 0.3% fee
      setToAmount(calculated);
    }
  }

  function switchTokens() {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  }

  function handleMax() {
    setFromAmount(currentFromToken.balance);
  }

  async function handleSwap() {
    setError("");
    
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    
    if (parseFloat(fromAmount) > parseFloat(currentFromToken.balance)) {
      setError("Insufficient balance");
      return;
    }
    
    if (fromToken === toToken) {
      setError("Cannot swap same token");
      return;
    }
    
    setStep(2);
  }

  async function confirmSwap() {
    setStep(3);
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const txHash = "0x" + Array.from({length: 64}, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join("");
      
      setStep(4);
      
      if (onTransactionComplete) {
        onTransactionComplete({
          type: "swap",
          from: fromToken,
          to: toToken,
          fromAmount: fromAmount,
          toAmount: toAmount,
          txHash: txHash,
          timestamp: new Date().toISOString()
        });
      }
      
      setTimeout(() => {
        onClose();
      }, 3000);
      
    } catch (err) {
      setError("Swap failed. Please try again.");
      setStep(1);
    } finally {
      setLoading(false);
    }
  }

  function goBack() {
    if (step === 2) {
      setStep(1);
    } else {
      onClose();
    }
  }

  const fromAmountINR = fromToken === "ETH" 
    ? `₹${(parseFloat(fromAmount || 0) * 281740).toLocaleString('en-IN')}`
    : fromToken === "USDC"
    ? `₹${(parseFloat(fromAmount || 0) * 84.5).toLocaleString('en-IN')}`
    : `₹${(parseFloat(fromAmount || 0) * 1000).toLocaleString('en-IN')}`; // Mock rate for others

  const toAmountINR = toToken === "ETH" 
    ? `₹${(parseFloat(toAmount || 0) * 281740).toLocaleString('en-IN')}`
    : toToken === "USDC"
    ? `₹${(parseFloat(toAmount || 0) * 84.5).toLocaleString('en-IN')}`
    : `₹${(parseFloat(toAmount || 0) * 1000).toLocaleString('en-IN')}`;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(5,5,8,0.95)",
      backdropFilter: "blur(20px)",
      zIndex: 1000,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20
    }}>
      <div className="panel" style={{
        width: "100%",
        maxWidth: 420,
        padding: 24,
        position: "relative"
      }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ 
            fontFamily: "var(--display)", 
            fontSize: 20, 
            fontWeight: 700,
            color: "var(--text)",
            margin: 0
          }}>
            {step === 1 && "Swap Tokens"}
            {step === 2 && "Confirm Swap"}
            {step === 3 && "Processing..."}
            {step === 4 && "Swap Complete!"}
          </h2>
          <div style={{ display: "flex", gap: 8 }}>
            <button 
              onClick={() => setShowSettings(!showSettings)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text3)",
                cursor: "pointer",
                fontSize: 16,
                padding: 4
              }}
            >
              ⚙️
            </button>
            <button 
              onClick={goBack}
              style={{
                background: "none",
                border: "none",
                color: "var(--text3)",
                cursor: "pointer",
                fontSize: 20,
                padding: 4
              }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div style={{
            padding: 16,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border)",
            borderRadius: 12,
            marginBottom: 16
          }}>
            <div className="label" style={{ marginBottom: 12 }}>Swap Settings</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span className="label">Slippage Tolerance</span>
                  <span style={{ fontSize: 11, color: "var(--accent)" }}>{slippage}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="5"
                  step="0.1"
                  value={slippage}
                  onChange={(e) => setSlippage(parseFloat(e.target.value))}
                  style={{ width: "100%" }}
                />
              </div>
              <div style={{ fontSize: 10, color: "var(--text3)" }}>
                Your transaction will revert if the price changes unfavorably by more than {slippage}%
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Form */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* From Token */}
            <div>
              <div className="label" style={{ marginBottom: 8 }}>From</div>
              <div style={{
                padding: 12,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border)",
                borderRadius: 12
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <input
                    type="number"
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    placeholder="0.00"
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--text)",
                      fontSize: 18,
                      fontWeight: 600,
                      fontFamily: "var(--mono)",
                      width: "60%",
                      outline: "none"
                    }}
                  />
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 11, color: "var(--text3)" }}>
                      Balance: {currentFromToken.balance}
                    </span>
                    <button
                      onClick={handleMax}
                      style={{
                        background: "rgba(0,229,255,0.1)",
                        border: "1px solid rgba(0,229,255,0.2)",
                        borderRadius: 6,
                        padding: "4px 8px",
                        color: "var(--accent)",
                        fontSize: 10,
                        fontWeight: 600,
                        cursor: "pointer"
                      }}
                    >
                      MAX
                    </button>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <select
                    value={fromToken}
                    onChange={(e) => setFromToken(e.target.value)}
                    style={{
                      background: "none",
                      border: "none",
                      color: currentFromToken.color,
                      fontSize: 14,
                      fontWeight: 600,
                      outline: "none",
                      cursor: "pointer"
                    }}
                  >
                    {tokens.map(token => (
                      <option key={token.symbol} value={token.symbol}>
                        {token.symbol}
                      </option>
                    ))}
                  </select>
                  {fromAmount && (
                    <span style={{ fontSize: 11, color: "var(--text2)" }}>
                      {fromAmountINR}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Switch Button */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button
                onClick={switchTokens}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,var(--accent),#0090cc)",
                  border: "none",
                  color: "#000",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16
                }}
              >
                ⇅
              </button>
            </div>

            {/* To Token */}
            <div>
              <div className="label" style={{ marginBottom: 8 }}>To (Estimated)</div>
              <div style={{
                padding: 12,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border)",
                borderRadius: 12
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <input
                    type="number"
                    value={toAmount}
                    readOnly
                    placeholder="0.00"
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--text)",
                      fontSize: 18,
                      fontWeight: 600,
                      fontFamily: "var(--mono)",
                      width: "60%",
                      outline: "none",
                      opacity: 0.7
                    }}
                  />
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>
                    Balance: {currentToToken.balance}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <select
                    value={toToken}
                    onChange={(e) => setToToken(e.target.value)}
                    style={{
                      background: "none",
                      border: "none",
                      color: currentToToken.color,
                      fontSize: 14,
                      fontWeight: 600,
                      outline: "none",
                      cursor: "pointer"
                    }}
                  >
                    {tokens.map(token => (
                      <option key={token.symbol} value={token.symbol}>
                        {token.symbol}
                      </option>
                    ))}
                  </select>
                  {toAmount && (
                    <span style={{ fontSize: 11, color: "var(--text2)" }}>
                      {toAmountINR}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Swap Info */}
            {fromAmount && toAmount && (
              <div style={{
                padding: 12,
                background: "rgba(0,229,255,0.05)",
                border: "1px solid rgba(0,229,255,0.1)",
                borderRadius: 8,
                fontSize: 11,
                color: "var(--text2)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>Rate:</span>
                  <span>1 {fromToken} = {(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(4)} {toToken}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>Price Impact:</span>
                  <span style={{ color: "var(--green)" }}>&lt; 0.1%</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>Network Fee:</span>
                  <span>~₹250</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Route:</span>
                  <span>Uniswap V3</span>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div style={{
                padding: "10px 14px",
                borderRadius: 8,
                background: "rgba(255,64,96,0.08)",
                border: "1px solid rgba(255,64,96,0.2)",
                fontFamily: "var(--mono)",
                fontSize: 11,
                color: "var(--red)",
                display: "flex",
                alignItems: "center",
                gap: 8
              }}>
                <span>⚠</span> {error}
              </div>
            )}

            {/* Swap Button */}
            <button
              className="btn btn-primary"
              onClick={handleSwap}
              disabled={!fromAmount || !toAmount || fromToken === toToken}
              style={{
                padding: "14px",
                fontSize: 14,
                borderRadius: 12,
                background: !fromAmount || !toAmount || fromToken === toToken ? "var(--bg3)" : "linear-gradient(135deg,var(--accent),#0090cc)"
              }}
            >
              {fromToken === toToken ? "Select Different Tokens" : "Swap"}
            </button>
          </div>
        )}

        {/* Step 2: Confirmation */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{
              padding: 16,
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border)",
              borderRadius: 12
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span className="label">You Pay</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>
                  {fromAmount} {fromToken}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span className="label">You Receive</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>
                  {toAmount} {toToken}
                </span>
              </div>
              <div style={{ 
                height: 1, 
                background: "var(--border)", 
                margin: "12px 0" 
              }}/>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="label">Rate</span>
                <span style={{ fontSize: 11, color: "var(--text2)" }}>
                  1 {fromToken} = {(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(4)} {toToken}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="label">Price Impact</span>
                <span style={{ fontSize: 11, color: "var(--green)" }}>&lt; 0.1%</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="label">Network Fee</span>
                <span style={{ fontSize: 11, color: "var(--text2)" }}>~₹250</span>
              </div>
            </div>

            <div style={{
              padding: 12,
              background: "rgba(240,192,96,0.05)",
              border: "1px solid rgba(240,192,96,0.2)",
              borderRadius: 8,
              fontSize: 11,
              color: "var(--gold)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span>⚠</span>
                <strong>Price Impact Warning</strong>
              </div>
              <div>
                This swap has a low price impact. You're getting a good rate!
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                className="btn btn-ghost"
                onClick={goBack}
                style={{ flex: 1, padding: "12px" }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={confirmSwap}
                style={{ flex: 1, padding: "12px" }}
              >
                Confirm Swap
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Processing */}
        {step === 3 && (
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            gap: 16,
            padding: "40px 20px"
          }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "linear-gradient(135deg,var(--accent),#0090cc)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "rotate360 1s linear infinite"
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="2" fill="none"/>
                <path d="M12 4a8 8 0 0 1 8 8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ textAlign: "center" }}>
              <h3 style={{ 
                fontFamily: "var(--display)", 
                fontSize: 18, 
                fontWeight: 600,
                color: "var(--text)",
                margin: "0 0 8px 0"
              }}>
                Swapping Tokens
              </h3>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 12,
                color: "var(--text2)",
                margin: 0
              }}>
                Exchanging {fromAmount} {fromToken} for {toAmount} {toToken}
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "center", 
            gap: 16,
            padding: "40px 20px"
          }}>
            <div style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "rgba(0,255,136,0.15)",
              border: "1px solid rgba(0,255,136,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l5 5L20 7" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ textAlign: "center" }}>
              <h3 style={{ 
                fontFamily: "var(--display)", 
                fontSize: 18, 
                fontWeight: 600,
                color: "var(--green)",
                margin: "0 0 8px 0"
              }}>
                Swap Complete!
              </h3>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 12,
                color: "var(--text2)",
                margin: "0 0 16px 0"
              }}>
                Successfully swapped {fromAmount} {fromToken} for {toAmount} {toToken}
              </p>
              <div style={{
                padding: 8,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                fontSize: 10,
                color: "var(--text3)",
                fontFamily: "var(--mono)",
                wordBreak: "break-all"
              }}>
                TX: 0x{Array.from({length: 64}, () => 
                  Math.floor(Math.random() * 16).toString(16)
                ).join("")}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Swap;
