import { useState, useEffect } from "react";

function Send({ onClose, onTransactionComplete }) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedToken, setSelectedToken] = useState("ETH");
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState("2.4817");
  const [gasFee, setGasFee] = useState("0.0021");
  const [error, setError] = useState("");
  const [step, setStep] = useState(1); // 1: form, 2: confirmation, 3: processing, 4: success

  const tokens = [
    { symbol: "ETH", name: "Ethereum", balance: "2.4817", value: "₹6,99,183", color: "#627eea" },
    { symbol: "USDC", name: "USD Coin", balance: "1,200", value: "₹1,01,400", color: "#2775CA" },
    { symbol: "LINK", name: "Chainlink", balance: "84.50", value: "₹1,14,244", color: "#2A5ADA" },
    { symbol: "UNI", name: "Uniswap", balance: "32.10", value: "₹16,329", color: "#FF007A" },
    { symbol: "AAVE", name: "Aave", balance: "5.80", value: "₹53,911", color: "#B6509E" },
  ];

  const currentToken = tokens.find(t => t.symbol === selectedToken);

  useEffect(() => {
    // Calculate gas fee based on token type
    if (selectedToken === "ETH") {
      setGasFee("0.0021");
    } else {
      setGasFee("0.0035");
    }
  }, [selectedToken]);

  function validateAddress(address) {
    // Basic Ethereum address validation
    return /^0x[a-fA-F0-9]{40}$/.test(address);
  }

  async function handleSend() {
    setError("");
    
    // Validation
    if (!recipient.trim()) {
      setError("Please enter a recipient address");
      return;
    }
    
    if (!validateAddress(recipient)) {
      setError("Invalid Ethereum address format");
      return;
    }
    
    if (!amount.trim() || parseFloat(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }
    
    if (parseFloat(amount) > parseFloat(currentToken.balance)) {
      setError("Insufficient balance");
      return;
    }
    
    setStep(2);
  }

  async function confirmSend() {
    setStep(3);
    setLoading(true);
    
    try {
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock transaction hash
      const txHash = "0x" + Array.from({length: 64}, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join("");
      
      setStep(4);
      
      // Update balance (mock)
      const newBalance = (parseFloat(currentToken.balance) - parseFloat(amount)).toFixed(4);
      setBalance(newBalance);
      
      // Notify parent component
      if (onTransactionComplete) {
        onTransactionComplete({
          type: "send",
          token: selectedToken,
          amount: amount,
          recipient: recipient,
          txHash: txHash,
          timestamp: new Date().toISOString()
        });
      }
      
      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 3000);
      
    } catch (err) {
      setError("Transaction failed. Please try again.");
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

  const amountInINR = selectedToken === "ETH" 
    ? `₹${(parseFloat(amount || 0) * 281740).toLocaleString('en-IN')}`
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
            {step === 1 && "Send Crypto"}
            {step === 2 && "Confirm Transaction"}
            {step === 3 && "Processing..."}
            {step === 4 && "Transaction Sent!"}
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
            {/* Token Selection */}
            <div>
              <div className="label" style={{ marginBottom: 8 }}>Select Token</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {tokens.map(token => (
                  <button
                    key={token.symbol}
                    onClick={() => setSelectedToken(token.symbol)}
                    className={`btn ${selectedToken === token.symbol ? "btn-primary" : "btn-ghost"}`}
                    style={{
                      padding: "8px 12px",
                      fontSize: 11,
                      borderRadius: 8,
                      background: selectedToken === token.symbol 
                        ? "linear-gradient(135deg,var(--accent),#0090cc)" 
                        : "rgba(255,255,255,0.04)",
                      color: selectedToken === token.symbol ? "#000" : "var(--text2)",
                      border: selectedToken === token.symbol ? "none" : "1px solid var(--border2)"
                    }}
                  >
                    <span style={{ color: token.color, fontWeight: 600 }}>{token.symbol}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient Address */}
            <div>
              <div className="label" style={{ marginBottom: 8 }}>Recipient Address</div>
              <input
                className="inp"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="0x..."
                style={{ fontFamily: "var(--mono)" }}
              />
            </div>

            {/* Amount */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div className="label">Amount</div>
                <div style={{ fontSize: 11, color: "var(--text3)" }}>
                  Balance: {currentToken.balance} {currentToken.symbol}
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  className="inp"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  style={{ 
                    fontFamily: "var(--mono)",
                    paddingRight: 80,
                    fontSize: 16,
                    fontWeight: 600
                  }}
                />
                <button
                  onClick={() => setAmount(currentToken.balance)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "var(--accent)",
                    cursor: "pointer",
                    fontFamily: "var(--mono)",
                    fontSize: 10,
                    fontWeight: 600
                  }}
                >
                  MAX
                </button>
              </div>
              {amount && (
                <div style={{ marginTop: 4, fontSize: 11, color: "var(--text2)" }}>
                  ≈ {amountInINR}
                </div>
              )}
            </div>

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

            {/* Gas Fee */}
            <div style={{
              padding: 12,
              background: "rgba(0,229,255,0.05)",
              border: "1px solid rgba(0,229,255,0.1)",
              borderRadius: 8,
              fontSize: 11,
              color: "var(--text2)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span>Estimated Gas Fee:</span>
                <span style={{ color: "var(--accent)" }}>{gasFee} ETH</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Network:</span>
                <span>Ethereum Mainnet</span>
              </div>
            </div>

            {/* Send Button */}
            <button
              className="btn btn-primary"
              onClick={handleSend}
              disabled={!recipient || !amount}
              style={{
                padding: "14px",
                fontSize: 14,
                borderRadius: 12,
                background: !recipient || !amount ? "var(--bg3)" : "linear-gradient(135deg,var(--accent),#0090cc)"
              }}
            >
              Send {selectedToken}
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
                <span className="label">Send</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text)" }}>
                  {amount} {selectedToken}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span className="label">To</span>
                <span style={{ fontSize: 11, color: "var(--accent)", fontFamily: "var(--mono)" }}>
                  {recipient.slice(0, 8)}…{recipient.slice(-6)}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span className="label">Gas Fee</span>
                <span style={{ fontSize: 11, color: "var(--text2)" }}>
                  {gasFee} ETH
                </span>
              </div>
              <div style={{ 
                height: 1, 
                background: "var(--border)", 
                margin: "12px 0" 
              }}/>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="label">Total</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
                  {amountInINR}
                </span>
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
                <strong>Transaction Warning</strong>
              </div>
              <div>
                Please verify the recipient address carefully. Crypto transactions cannot be reversed.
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
                onClick={confirmSend}
                style={{ flex: 1, padding: "12px" }}
              >
                Confirm Send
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
                Processing Transaction
              </h3>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 12,
                color: "var(--text2)",
                margin: 0
              }}>
                Sending {amount} {selectedToken} to {recipient.slice(0, 8)}…{recipient.slice(-6)}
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
                Transaction Sent!
              </h3>
              <p style={{ 
                fontFamily: "var(--mono)", 
                fontSize: 12,
                color: "var(--text2)",
                margin: "0 0 16px 0"
              }}>
                Successfully sent {amount} {selectedToken}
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

export default Send;
