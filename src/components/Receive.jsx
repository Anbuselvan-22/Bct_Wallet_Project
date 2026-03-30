import { useState, useEffect } from "react";

function Receive({ onClose, onTransactionComplete }) {
  const [selectedToken, setSelectedToken] = useState("ETH");
  const [amount, setAmount] = useState("");
  const [showAmount, setShowAmount] = useState(false);
  const [copied, setCopied] = useState(false);
  const [qrGenerated, setQrGenerated] = useState(false);
  const [address] = useState("0x71C7656EC7ab88b098defB751B7401B5f6d8976F");

  const tokens = [
    { symbol: "ETH", name: "Ethereum", balance: "2.4817", value: "₹6,99,183", color: "#627eea" },
    { symbol: "USDC", name: "USD Coin", balance: "1,200", value: "₹1,01,400", color: "#2775CA" },
    { symbol: "LINK", name: "Chainlink", balance: "84.50", value: "₹1,14,244", color: "#2A5ADA" },
    { symbol: "UNI", name: "Uniswap", balance: "32.10", value: "₹16,329", color: "#FF007A" },
    { symbol: "AAVE", name: "Aave", balance: "5.80", value: "₹53,911", color: "#B6509E" },
  ];

  const currentToken = tokens.find(t => t.symbol === selectedToken);

  function copyAddress() {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function generateQR() {
    setQrGenerated(true);
  }

  function shareAddress() {
    if (navigator.share) {
      navigator.share({
        title: 'My Ethereum Address',
        text: `Send ${selectedToken} to this address: ${address}`,
        url: `ethereum:${address}`
      });
    } else {
      copyAddress();
    }
  }

  const amountInINR = selectedToken === "ETH" 
    ? `₹${(parseFloat(amount || 0) * 281740).toLocaleString('en-IN')}`
    : `₹${(parseFloat(amount || 0) * 84.5).toLocaleString('en-IN')}`;

  const paymentRequest = amount 
    ? `ethereum:${address}?value=${(parseFloat(amount) * 1e18).toString()}`
    : `ethereum:${address}`;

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
            Receive Crypto
          </h2>
          <button 
            onClick={onClose}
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

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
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

          {/* QR Code Section */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            padding: 20,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border)",
            borderRadius: 16
          }}>
            {/* QR Code Placeholder */}
            <div style={{
              width: 200,
              height: 200,
              background: "white",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden"
            }}>
              {qrGenerated ? (
                <div style={{
                  width: "100%",
                  height: "100%",
                  background: `repeating-linear-gradient(
                    0deg,
                    #000,
                    #000 4px,
                    #fff 4px,
                    #fff 8px
                  ), repeating-linear-gradient(
                    90deg,
                    #000,
                    #000 4px,
                    #fff 4px,
                    #fff 8px
                  )`,
                  opacity: 0.8
                }} />
              ) : (
                <div style={{ textAlign: "center", color: "#000", padding: 20 }}>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>📱</div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>QR Code</div>
                </div>
              )}
              
              {/* Logo in center */}
              <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 40,
                height: 40,
                background: "white",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #000"
              }}>
                <span style={{ color: currentToken.color, fontSize: 16, fontWeight: 700 }}>
                  {selectedToken.slice(0, 2)}
                </span>
              </div>
            </div>

            {!qrGenerated && (
              <button
                className="btn btn-primary"
                onClick={generateQR}
                style={{ padding: "10px 20px", fontSize: 12 }}
              >
                Generate QR Code
              </button>
            )}
          </div>

          {/* Address Display */}
          <div>
            <div className="label" style={{ marginBottom: 8 }}>Your Wallet Address</div>
            <div style={{
              padding: 12,
              background: "rgba(0,229,255,0.05)",
              border: "1px solid rgba(0,229,255,0.1)",
              borderRadius: 8,
              fontFamily: "var(--mono)",
              fontSize: 11,
              color: "var(--accent)",
              wordBreak: "break-all",
              display: "flex",
              alignItems: "center",
              gap: 8
            }}>
              <span style={{ flex: 1 }}>{address}</span>
              <button
                onClick={copyAddress}
                style={{
                  background: "none",
                  border: "none",
                  color: copied ? "var(--green)" : "var(--accent)",
                  cursor: "pointer",
                  padding: 4
                }}
              >
                {copied ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="4" y="4" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.1"/>
                    <path d="M2 8V2h6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                )}
              </button>
            </div>
            {copied && (
              <div style={{ fontSize: 10, color: "var(--green)", marginTop: 4 }}>
                Address copied to clipboard!
              </div>
            )}
          </div>

          {/* Amount Request */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <input
                type="checkbox"
                id="requestAmount"
                checked={showAmount}
                onChange={(e) => setShowAmount(e.target.checked)}
                style={{ accentColor: "var(--accent)" }}
              />
              <label htmlFor="requestAmount" className="label" style={{ margin: 0 }}>
                Request Specific Amount
              </label>
            </div>
            
            {showAmount && (
              <div>
                <input
                  className="inp"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  style={{ 
                    fontFamily: "var(--mono)",
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 8
                  }}
                />
                {amount && (
                  <div style={{ fontSize: 11, color: "var(--text2)" }}>
                    ≈ {amountInINR}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Network Info */}
          <div style={{
            padding: 12,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 11,
            color: "var(--text2)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span>Network:</span>
              <span>Ethereum Mainnet</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span>Token:</span>
              <span style={{ color: currentToken.color }}>{currentToken.name}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Current Balance:</span>
              <span>{currentToken.balance} {currentToken.symbol}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: 12 }}>
            <button
              className="btn btn-ghost"
              onClick={shareAddress}
              style={{ flex: 1, padding: "12px" }}
            >
              Share Address
            </button>
            <button
              className="btn btn-primary"
              onClick={copyAddress}
              style={{ flex: 1, padding: "12px" }}
            >
              Copy Address
            </button>
          </div>

          {/* Warning */}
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
              <strong>Security Notice</strong>
            </div>
            <div>
              Only send {selectedToken} to this address. Sending other tokens may result in permanent loss.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Receive;
