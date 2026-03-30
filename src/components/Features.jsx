import { useState, useEffect } from "react";

function Features() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      id: 0,
      icon: "🔐",
      title: "Bank-Grade Security",
      description: "Military-grade encryption with multi-signature wallet protection and hardware wallet integration",
      details: [
        "256-bit AES encryption",
        "Multi-signature support",
        "Hardware wallet compatibility",
        "Biometric authentication",
        "Regular security audits"
      ],
      color: "var(--primary)"
    },
    {
      id: 1,
      icon: "⚡",
      title: "Lightning Fast Transactions",
      description: "Execute trades and transfers in milliseconds with our optimized blockchain infrastructure",
      details: [
        "Sub-2 second execution",
        "Layer 2 integration",
        "Optimized gas fees",
        "MEV protection",
        "Smart routing"
      ],
      color: "var(--accent)"
    },
    {
      id: 2,
      icon: "💎",
      title: "Premium Analytics",
      description: "Advanced portfolio tracking with AI-powered insights and predictive market analysis",
      details: [
        "Real-time portfolio analytics",
        "AI market predictions",
        "Risk assessment tools",
        "Performance tracking",
        "Tax reporting"
      ],
      color: "var(--accent4)"
    },
    {
      id: 3,
      icon: "🌍",
      title: "Global DeFi Access",
      description: "Connect to 50+ blockchains and 10,000+ DeFi protocols from a single interface",
      details: [
        "50+ blockchain networks",
        "10,000+ DeFi protocols",
        "Cross-chain bridges",
        "Yield farming",
        "Liquidity pools"
      ],
      color: "var(--success)"
    },
    {
      id: 4,
      icon: "🛡️",
      title: "Insurance & Protection",
      description: "Comprehensive insurance coverage and protection against smart contract vulnerabilities",
      details: [
        "Smart contract insurance",
        "Asset protection",
        "Hack coverage",
        "Slippage protection",
        "24/7 monitoring"
      ],
      color: "var(--warning)"
    },
    {
      id: 5,
      icon: "📱",
      title: "Mobile Excellence",
      description: "Native mobile apps with full feature parity and seamless synchronization",
      details: [
        "iOS & Android apps",
        "Biometric login",
        "Push notifications",
        "Offline mode",
        "Cloud sync"
      ],
      color: "var(--accent2)"
    }
  ];

  const stats = [
    { value: "50+", label: "Blockchains", growth: "+12%" },
    { value: "10K+", label: "DeFi Protocols", growth: "+25%" },
    { value: "$2.5B+", label: "TVL", growth: "+18%" },
    { value: "500K+", label: "Users", growth: "+45%" }
  ];

  const testimonials = [
    {
      name: "Alex Chen",
      role: "DeFi Trader",
      content: "EtherVault has completely transformed my trading experience. The analytics are unmatched!",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "Institutional Investor",
      content: "The security features and multi-chain support make this the best platform for our needs.",
      rating: 5
    },
    {
      name: "Marcus Johnson",
      role: "Yield Farmer",
      content: "I've tried every platform out there, but nothing compares to the speed and reliability here.",
      rating: 5
    }
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>
      {/* Hero Section */}
      <div style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden"
      }}>
        {/* Animated Background */}
        <div className="grid-bg"/>
        <div className="scanline-fx"/>
        
        {/* Floating Elements */}
        <div style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: 200,
          height: 200,
          background: "radial-gradient(circle, rgba(148, 103, 255, 0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "floatUp 6s ease-in-out infinite"
        }}/>
        <div style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: 300,
          height: 300,
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          animation: "floatUp 8s ease-in-out infinite reverse"
        }}/>

        {/* Hero Content */}
        <div style={{
          textAlign: "center",
          zIndex: 1,
          padding: "0 20px",
          maxWidth: 800
        }}>
          <div className="fade-in">
            <span className="pill pill-purple" style={{ fontSize: 12, marginBottom: 20 }}>
              🚀 NEXT-GEN DEFI PLATFORM
            </span>
            
            <h1 style={{
              fontFamily: "var(--display)",
              fontSize: "clamp(48px, 8vw, 72px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: 24,
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 40px rgba(148, 103, 255, 0.3)"
            }}>
              The Future of
              <br/>
              Decentralized Finance
            </h1>
            
            <p style={{
              fontFamily: "var(--display)",
              fontSize: "clamp(18px, 3vw, 24px)",
              color: "var(--text2)",
              lineHeight: 1.6,
              marginBottom: 40,
              maxWidth: 600,
              margin: "0 auto 40px"
            }}>
              Experience the power of institutional-grade DeFi tools with the simplicity of a mobile app. 
              Trade, stake, and manage your digital assets across 50+ blockchains.
            </p>
            
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn-primary" style={{ padding: "16px 32px", fontSize: 16 }}>
                Start Trading Now
              </button>
              <button className="btn btn-ghost" style={{ padding: "16px 32px", fontSize: 16 }}>
                View Documentation
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          color: "var(--text3)"
        }}>
          <span style={{ fontSize: 12, fontFamily: "var(--mono)" }}>Scroll to explore</span>
          <div style={{
            width: 2,
            height: 30,
            background: "var(--primary)",
            borderRadius: 1,
            animation: "pulse-glow 2s infinite"
          }}/>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{
        padding: "80px 20px",
        background: "linear-gradient(180deg, var(--bg) 0%, var(--bg1) 100%)"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 24
          }}>
            {stats.map((stat, i) => (
              <div key={i} className="panel" style={{
                padding: 32,
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
              }}>
                <div style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  padding: "8px 16px",
                  background: "var(--success-light)",
                  color: "var(--success)",
                  fontSize: 12,
                  fontFamily: "var(--mono)",
                  fontWeight: 600,
                  borderRadius: "0 0 0 var(--r2)"
                }}>
                  {stat.growth}
                </div>
                <div style={{
                  fontSize: "clamp(32px, 5vw, 48px)",
                  fontWeight: 800,
                  color: "var(--primary)",
                  marginBottom: 8,
                  fontFamily: "var(--display)"
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: 14,
                  color: "var(--text2)",
                  fontFamily: "var(--mono)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em"
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 60 }}>
          <h2 style={{
            fontFamily: "var(--display)",
            fontSize: "clamp(36px, 6vw, 48px)",
            fontWeight: 800,
            marginBottom: 16,
            background: "var(--gradient-primary)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Powerful Features
          </h2>
          <p style={{
            fontSize: 18,
            color: "var(--text2)",
            maxWidth: 600,
            margin: "0 auto"
          }}>
            Everything you need to succeed in the world of decentralized finance
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: 32,
          maxWidth: 1200,
          margin: "0 auto"
        }}>
          {features.map((feature, i) => (
            <div
              key={feature.id}
              className={`panel ${activeFeature === i ? 'corner' : ''}`}
              style={{
                padding: 32,
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(.16,1,.3,1)",
                transform: activeFeature === i ? "translateY(-8px)" : "translateY(0)",
                border: activeFeature === i ? "2px solid var(--primary)" : "1px solid var(--border)"
              }}
              onClick={() => setActiveFeature(i)}
              onMouseEnter={() => setActiveFeature(i)}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 20 }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: feature.color + "20",
                  border: `1px solid ${feature.color}40`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24
                }}>
                  {feature.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontFamily: "var(--display)",
                    fontSize: 20,
                    fontWeight: 700,
                    marginBottom: 8,
                    color: feature.color
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: 14,
                    color: "var(--text2)",
                    lineHeight: 1.6
                  }}>
                    {feature.description}
                  </p>
                </div>
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {feature.details.map((detail, j) => (
                  <div key={j} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12,
                    color: "var(--text3)",
                    fontFamily: "var(--mono)"
                  }}>
                    <div style={{
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      background: feature.color
                    }}/>
                    {detail}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{
        padding: "80px 20px",
        background: "linear-gradient(180deg, var(--bg1) 0%, var(--bg) 100%)"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 60 }}>
          <h2 style={{
            fontFamily: "var(--display)",
            fontSize: "clamp(36px, 6vw, 48px)",
            fontWeight: 800,
            marginBottom: 16,
            background: "var(--gradient-secondary)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Trusted by Thousands
          </h2>
          <p style={{
            fontSize: 18,
            color: "var(--text2)",
            maxWidth: 600,
            margin: "0 auto"
          }}>
            See what our users have to say about their experience
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 32,
          maxWidth: 1200,
          margin: "0 auto"
        }}>
          {testimonials.map((testimonial, i) => (
            <div key={i} className="panel" style={{ padding: 32 }}>
              <div style={{ marginBottom: 20 }}>
                {[...Array(5)].map((_, j) => (
                  <span key={j} style={{ color: j < testimonial.rating ? "var(--gold)" : "var(--border)", fontSize: 16 }}>
                    ★
                  </span>
                ))}
              </div>
              <p style={{
                fontSize: 16,
                color: "var(--text2)",
                lineHeight: 1.6,
                marginBottom: 20,
                fontStyle: "italic"
              }}>
                "{testimonial.content}"
              </p>
              <div>
                <div style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "var(--text)",
                  marginBottom: 4
                }}>
                  {testimonial.name}
                </div>
                <div style={{
                  fontSize: 12,
                  color: "var(--text3)",
                  fontFamily: "var(--mono)"
                }}>
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ padding: "80px 20px" }}>
        <div className="panel corner" style={{
          maxWidth: 800,
          margin: "0 auto",
          padding: 60,
          textAlign: "center",
          background: "var(--gradient-primary)",
          border: "none"
        }}>
          <h2 style={{
            fontFamily: "var(--display)",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 800,
            marginBottom: 20,
            color: "#fff",
            textShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            Ready to Get Started?
          </h2>
          <p style={{
            fontSize: 18,
            color: "rgba(255,255,255,0.9)",
            marginBottom: 32,
            maxWidth: 500,
            margin: "0 auto 32px"
          }}>
            Join thousands of users who have already transformed their DeFi experience
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn" style={{
              background: "#fff",
              color: "var(--primary)",
              padding: "16px 32px",
              fontSize: 16,
              fontWeight: 600,
              borderRadius: "var(--r3)",
              border: "none"
            }}>
              Create Free Account
            </button>
            <button className="btn btn-ghost" style={{
              background: "rgba(255,255,255,0.1)",
              color: "#fff",
              padding: "16px 32px",
              fontSize: 16,
              border: "1px solid rgba(255,255,255,0.2)"
            }}>
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
