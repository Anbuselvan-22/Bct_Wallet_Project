import { useState, useEffect } from "react";

function Bridge({ onClose, onTransactionComplete }) {
  const [fromChain, setFromChain] = useState("Ethereum");
  const [toChain, setToChain] = useState("Polygon");
  const [fromToken, setFromToken] = useState("ETH");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: form, 2: confirmation, 3: processing, 4: success
  const [error, setError] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("15-30 minutes");
  const [bridgeFee, setBridgeFee] = useState("₹500");

  const chains = [
    { 
      name: "Ethereum", 
      symbol: "ETH", 
      color: "#627eea",
      rpc: "https://mainnet.infura.io/v3/...",
      bridgeTime: "15-30 minutes"
    },
    { 
      name: "Polygon", 
      symbol: "MATIC", 
      color: "#8247E5",
      rpc: "https://polygon-rpc.com",
      bridgeTime: "5-10 minutes"
    },
    { 
      name: "Arbitrum", 
      symbol: "ARB", 
      color: "#28A0F0",
      rpc: "https://arb1.arbitrum.io/rpc",
      bridgeTime: "10-15 minutes"
    },
    { 
      name: "Optimism", 
      symbol: "OP", 
      color: "#FF0420",
      rpc: "https://mainnet.optimism.io",
      bridgeTime: "10-15 minutes"
    },
    { 
      name: "BSC", 
      symbol: "BSC", 
      color: "#F0B90B",
      rpc: "https://bsc-dataseed1.binance.org",
      bridgeTime: "5-10 minutes"
    },
    { 
      name: "Avalanche", 
      symbol: "AVAX", 
      color: "#E84142",
      rpc: "https://api.avax.network/ext/bc/C/rpc",
      bridgeTime: "5-10 minutes"
    }
  ];

  const tokens = [
    { symbol: "ETH", name: "Ethereum", balance: "2.4817", value: "₹6,99,183", color: "#627eea" },
    { symbol: "USDC", name: "USD Coin", balance: "1,200", value: "₹1,01,400", color: "#2775CA" },
    { symbol: "USDT", name: "Tether", balance: "800", value: "₹67,600", color: "#26A17B" },
    { symbol: "WBTC", name: "Wrapped Bitcoin", balance: "0.025", value: "₹10,72,500", color: "#F7931A" },
    { symbol: "DAI", name: "Dai", balance: "500", value: "₹42,250", color: "#F5AC37" },
  ];

  const currentFromChain = chains.find(c => c.name === fromChain);
  const currentToChain = chains.find(c => c.name === toChain);
  const currentToken = tokens.find(t => t.symbol === fromToken);

  useEffect(() => {
    // Update estimated time and fee based on chains
    const fromChainData = chains.find(c => c.name === fromChain);
    const toChainData = chains.find(c => c.name === toChain);
    
    if (fromChainData && toChainData) {
      // Mock calculation based on chain distance
      const baseTime = Math.max(
        parseInt(fromChainData.bridgeTime.split('-')[0]),
        parseInt(toChainData.bridgeTime.split('-')[0])
      );
      setEstimatedTime(`${baseTime}-${baseTime + 15} minutes`);
      
      // Mock bridge fee calculation
      const baseFee = fromChain === "Ethereum" ? 500 : 300;
      setBridgeFee(`₹${baseFee + Math.floor(Math.random() * 200)}`);
    }
  }, [fromChain, toChain]);

  function switchChains() {
    setFromChain(toChain);
    setToChain(fromChain);
  }

  function handleMax() {
    setAmount(currentToken.balance);
  }

  async function handleBridge() {
    setError("");
    
    if (!amount || parseFloat(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    
    if (parseFloat(amount) > parseFloat(currentToken.balance)) {
      setError("Insufficient balance");
      return;
    }
    
    if (fromChain === toChain) {
      setError("Please select different chains");
      return;
    }
    
    setStep(2);
  }

  async function confirmBridge() {
    setStep(3);
    setLoading(true);
    
    try {
      // Simulate bridge processing time
      const processingTime = Math.floor(Math.random() * 3000) + 2000;
      await new Promise(resolve => setTimeout(resolve, processingTime));
      
      const txHash = "0x" + Array.from({length: 64}, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join("");
      
      setStep(4);
      
      if (onTransactionComplete) {
        onTransactionComplete({
          type: "bridge",
          from: fromChain,
          to: toChain,
          token: fromToken,
          amount: amount,
          txHash: txHash,
          timestamp: new Date().toISOString()
        });
      }
      
      setTimeout(() => {
        onClose();
      }, 3000);
      
    } catch (err) {
      setError("Bridge failed. Please try again.");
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

  const amountINR = fromToken === "ETH" 
    ? `₹${(parseFloat(amount || 0) * 281740).toLocaleString('en-IN')}`
    : fromToken === "USDC" || fromToken === "USDT"
    ? `₹${(parseFloat(amount || 0) * 84.5).toLocaleString('en-IN')}`
    : `₹${(parseFloat(amount || 0) * 84.5).toLocaleString('en-IN')}`;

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
            {step === 1 && "Bridge Assets"}
            {step === 2 && "Confirm Bridge"}
            {step === 3 && "Bridging..."}
            {step === 4 && "Bridge Complete!"}
          </h2>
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

        {/* Step 1: Form */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* From Chain */}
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
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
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
                      Balance: {currentToken.balance}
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
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: currentFromChain.color,
                      opacity: 0.8
                    }}/>
                    <select
                      value={fromChain}
                      onChange={(e) => setFromChain(e.target.value)}
                      style={{
                        background: "none",
                        border: "none",
                        color: currentFromChain.color,
                        fontSize: 14,
                        fontWeight: 600,
                        outline: "none",
                        cursor: "pointer"
                      }}
                    >
                      {chains.map(chain => (
                        <option key={chain.name} value={chain.name}>
                          {chain.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {amount && (
                    <span style={{ fontSize: 11, color: "var(--text2)" }}>
                      {amountINR}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Switch Button */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <button
                onClick={switchChains}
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

            {/* To Chain */}
            <div>
              <div className="label" style={{ marginBottom: 8 }}>To</div>
              <div style={{
                padding: 12,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border)",
                borderRadius: 12
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <input
                    type="number"
                    value={amount}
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
                    Est. Arrival: {estimatedTime}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: currentToChain.color,
                      opacity: 0.8
                    }}/>
                    <select
                      value={toChain}
                      onChange={(e) => setToChain(e.target.value)}
                      style={{
                        background: "none",
                        border: "none",
                        color: currentToChain.color,
                        fontSize: 14,
                        fontWeight: 600,
                        outline: "none",
                        cursor: "pointer"
                      }}
                    >
                      {chains.map(chain => (
                        <option key={chain.name} value={chain.name}>
                          {chain.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {amount && (
                    <span style={{ fontSize: 11, color: "var(--text2)" }}>
                      {amountINR}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Token Selection */}
            <div>
              <div className="label" style={{ marginBottom: 8 }}>Select Token</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {tokens.map(token => (
                  <button
                    key={token.symbol}
                    onClick={() => setFromToken(token.symbol)}
                    className={`btn ${fromToken === token.symbol ? "btn-primary" : "btn-ghost"}`}
                    style={{
                      padding: "8px 12px",
                      fontSize: 11,
                      borderRadius: 8,
                      background: fromToken === token.symbol 
                        ? "linear-gradient(135deg,var(--accent),#0090cc)" 
                        : "rgba(255,255,255,0.04)",
                      color: fromToken === token.symbol ? "#000" : "var(--text2)",
                      border: fromToken === token.symbol ? "none" : "1px solid var(--border2)"
                    }}
                  >
                    <span style={{ color: token.color, fontWeight: 600 }}>{token.symbol}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bridge Info */}
            {amount && fromChain !== toChain && (
              <div style={{
                padding: 12,
                background: "rgba(0,229,255,0.05)",
                border: "1px solid rgba(0,229,255,0.1)",
                borderRadius: 8,
                fontSize: 11,
                color: "var(--text2)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>Bridge Fee:</span>
                  <span>{bridgeFee}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>Est. Time:</span>
                  <span>{estimatedTime}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span>Protocol:</span>
                  <span>LayerZero</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>You'll Receive:</span>
                  <span style={{ color: "var(--accent)" }}>{amount} {fromToken}</span>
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

            {/* Bridge Button */}
            <button
              className="btn btn-primary"
              onClick={handleBridge}
              disabled={!amount || fromChain === toChain}
              style={{
                padding: "14px",
                fontSize: 14,
                borderRadius: 12,
                background: !amount || fromChain === toChain ? "var(--bg3)" : "linear-gradient(135deg,var(--accent),#0090cc)"
              }}
            >
              {fromChain === toChain ? "Select Different Chains" : "Bridge Assets"}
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
                <span className="label">From</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
                  {amount} {fromToken}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: currentFromChain.color
                  }}/>
                  <span style={{ fontSize: 11, color: "var(--text2)" }}>{fromChain}</span>
                </div>
                <div style={{ margin: "0 8px", color: "var(--text3)" }}>→</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: currentToChain.color
                  }}/>
                  <span style={{ fontSize: 11, color: "var(--text2)" }}>{toChain}</span>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span className="label">You'll Receive</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)" }}>
                  {amount} {fromToken}
                </span>
              </div>
              <div style={{ 
                height: 1, 
                background: "var(--border)", 
                margin: "12px 0" 
              }}/>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="label">Bridge Fee</span>
                <span style={{ fontSize: 11, color: "var(--text2)" }}>{bridgeFee}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="label">Est. Time</span>
                <span style={{ fontSize: 11, color: "var(--text2)" }}>{estimatedTime}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="label">Protocol</span>
                <span style={{ fontSize: 11, color: "var(--text2)" }}>LayerZero</span>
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
                <strong>Bridge Notice</strong>
              </div>
              <div>
                Cross-chain bridges typically take {estimatedTime}. Your assets will be securely locked and released on the destination chain.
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
                onClick={confirmBridge}
                style={{ flex: 1, padding: "12px" }}
              >
                Confirm Bridge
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
                Bridging Assets
              </h3>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 12,
                color: "var(--text2)",
                margin: "0 0 8px 0"
              }}>
                Moving {amount} {fromToken} from {fromChain} to {toChain}
              </p>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 11,
                color: "var(--text3)",
                margin: 0
              }}>
                Estimated time: {estimatedTime}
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
                Bridge Initiated!
              </h3>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 12,
                color: "var(--text2)",
                margin: "0 0 16px 0"
              }}>
                Your {amount} {fromToken} is being bridged to {toChain}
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
              <div style={{
                marginTop: 12,
                padding: 8,
                background: "rgba(0,229,255,0.05)",
                border: "1px solid rgba(0,229,255,0.1)",
                borderRadius: 8,
                fontSize: 10,
                color: "var(--accent)"
              }}>
                Estimated arrival: {estimatedTime}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Bridge;
