import React, { useState } from "react";
import './App.css';
function Footer() {
  return (
    <footer className="main-footer-container">
      <div className="footer-cta-block">
        <span className="cta-top-tag">&mdash; THE NEXT STEP</span>
        <h2 className="cta-main-title">The longer your systems stay disconnected, the more it costs you.</h2>
        <p className="cta-subtitle">60 seconds to see the figure. 30 minutes to know what to fix first.</p>
        <div className="cta-buttons-container">
          <button className="btn-yellow">See what it is costing you &rarr;</button>
          <button className="btn-white">Book a 30-minute review</button>
        </div>
        <p className="cta-bottom-note">No email needed. No pitch. You keep whatever we find.</p>
      </div>

      
      <div className="footer-links-grid">
        <div className="footer-col brand-col">
          <h3 className="footer-logo">MYT<span>.Digital</span></h3>
          <p className="brand-sub">Making your systems work together</p>
          <p className="brand-desc">
            Your team is already using AI. We connect the systems and clean the data behind multi-channel retail, wholesale and eCommerce, so search, AI and your own decisions can finally rely on it.
          </p>
          <a href="#" className="linkedin-link">
            <span className="in-icon">in</span> Connect with Hemal
          </a>
        </div>

        <div className="footer-col">
          <h4>WHERE IT BREAKS</h4>
          <ul>
            <li><a href="#">All problem areas</a></li>
            <li><a href="#">Stock mismatches</a></li>
            <li><a href="#">Manual reconciliation</a></li>
            <li><a href="#">Lost enquiries</a></li>
            <li><a href="#">Failed AI projects</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>INTEGRATION</h4>
          <ul>
            <li><a href="#">All integrations</a></li>
            <li><a href="#">Shopify + QuickBooks</a></li>
            <li><a href="#">Shopify + Xero</a></li>
            <li><a href="#">ERP integration</a></li>
            <li><a href="#">WhatsApp + CRM</a></li>
            <li><a href="#">Data migration</a></li>
            <li><a href="#">Business intelligence</a></li>
            <li><a href="#">AI visibility</a></li>
            <li><a href="#">AI agents & automation</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>MYT DIGITAL</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">How we work</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Talk to Hemal</a></li>
            <li><a href="#">Insights</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <span className="copyright-text">© 2026 MYT Digital • UK • US • EU</span>
        <a href="#" className="bottom-center-link">Not sure where your money is leaking? Check in 60 seconds &rarr;</a>
        <div className="bottom-right-links">
          <a href="#">Privacy</a> • <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}

function App(){
  const [nodes, setnodes] = useState([
    { id: 1, title: 'Online Store', subtitle: 'Shopify / Woo', position: 'node-top' },
    { id: 2, title: 'POS In-Store', subtitle: 'Lightspeed', position: 'node-right' },
    { id: 3, title: 'Customer', subtitle: 'CRM', position: 'node-bottom-right' },
    { id: 4, title: 'Reports', subtitle: 'Power BI', position: 'node-bottom' },
    { id: 5, title: 'Inventory', subtitle: 'ERP', position: 'node-bottom-left' },
    { id: 6, title: 'Accounting', subtitle: 'QB / Xero', position: 'node-left' },
  ]);
  const [activeFaq, setActiveFaq] = useState(null);

  const faqData = [
    {
      q: "Do we need to replace all our systems?",
      a: "Usually not. In most cases we keep the tools you have and connect them. We'll tell you on the first call if you genuinely need a replacement, and most of the time you won't."
    },
    {
      q: "We tried a connector app and it broke. How is this different?",
      a: "Connector apps are generic and break when APIs change. We build robust, custom integration layers tailored specifically to your workflows and data models."
    },
    {
      q: "Is this advice, or hands-on work?",
      a: "Hands-on. Hemal leads the architecture on every project and signs off on every go-live, working with a small team of specialists on execution."
    },
    {
      q: "How quickly do we see what's wrong?",
      a: "The 60-second Money-Leak Check gives you a first figure now. A 30-minute review gives you a written priority note and a realistic timeline."
    },
    {
      q: "Who is this for?",
      a: "Owner-led retail, wholesale, and multi-channel businesses where the owner still feels every broken process personally."
    },
    {
      q: "Can you build us an AI agent?",
      a: "Yes, and we start with the diagnostic. An agent built on data you cannot trust acts on the disagreement, confidently and at speed. If your foundation is not ready, we will tell you, and tell you what it takes to get ready before we build."
    },
    {
      q: "Will this become another system nobody maintains?",
      a: "No. The Embed stage includes 30/60/90-day support and structured handover training so your team can run the system confidently after we leave."
    }
  ];
  
  return(
    <div className="home-page">
        <nav className="navbar">
          <a href="#" className="logo">MYT <span>.Digital</span></a>
          <ul className="nav-links">
          {['Where it breaks', 'How we work', 'Integration', 'Business intelligence', 'AI visibility', 'Pricing', 'Assessment'].map((link, index) => (
            <li key={index}><a href="#">{link}</a></li>
          ))}
        </ul>
        <button className="ctn-btn"> Check Your Money Link &rarr;</button>
        </nav>

        <div className="alert-bar"> 
          <span className="alert-title"> SOUND FAMILIAR </span>
          <p className="alert-text">"Why am I still copying the same numbers between my website, stock, and accounts?"</p>
        </div>

        <section className="hero-container">
          <div className="hero-content">
            <p className="hero-subtitle"><span className="dash"></span> SYSTEM INTEGRATION &bull; AI AGENTS </p>
            <h1 className="hero-title"> 
              Your website, your stock, and your accounts tell three different stories. <span className="highlight">We Make Them agree.</span>
            </h1>
            <p className="hero-description">
              We connect Shopify, WooCommerce, Lightspeed, POS, QuickBooks, Xero, and ERP systems. No more manual copy-pasting, reconciliations, or conflicting reports. The result is data your business can trust, and the foundation AI agents actually work on.
            </p>
            <p className="action-top-text">
                <span className="dot">&bull;</span> Multi-channel retail and wholesale 
                <span className="dot">&bull;</span> UK &bull; US &bull; EU 
                <span className="dot">&bull;</span> Vendor-neutral
              </p>
              <div className="hero-buttons">
                <button className="btn-primary-yellow">See what it is costing you &rarr;</button>
                <button className="btn-outline-dark">Book a 30-minute review</button>
              </div>
              <p className="action-bottom-text">
                60 seconds. No email needed. You keep the figure.
              </p>
          </div>
          <div className="hero-diagram">
            <div className="center-circle">
              <span>AI Ready</span>
              <strong>One Business <br />Data In sync</strong>
            </div>
            {nodes.map((node) =>(
              <div key={node.id} className={"node " + node.position}>
                {node.title} <small>{node.subtitle}</small>
              </div>
            ))} 
          </div>
        </section>

        <section className="cost-gaps-section">
          <div className="cost-header">
            <span className="cost-top-tag">&mdash; WHERE THE COST HIDES</span>
            <h2 className="cost-main-title">
              Each of your systems works. The problem sits in the gaps between them.
            </h2>
            <p className="cost-subtitle">
              Not on one invoice you can point to. Quietly, every week, in wasted hours, lost sales, and numbers nobody fully trusts.
            </p>
          </div>

          <div className="cost-grid">
            <div className="cost-card">
              <div>
                <span className="card-mini-tag">STOCK</span>
                <h3 className="card-title">Stock that disagrees with itself</h3>
                <h4 className="card-sub-title">Your Shopify store sells what the shelf no longer has.</h4>
                <p className="card-desc">No real-time sync means you find out at packing, and that customer never orders again.</p>
              </div>
              <button className="card-btn">Where this breaks &rarr;</button>
            </div>

            <div className="cost-card">
              <div>
                <span className="card-mini-tag">ENQUIRIES</span>
                <h3 className="card-title">Leads that go cold before you respond</h3>
                <h4 className="card-sub-title">Leads land in email, WhatsApp, and Instagram DMs.</h4>
                <p className="card-desc">With no shared inbox, most slip through the cracks before you even see them.</p>
              </div>
              <button className="card-btn">Where this breaks &rarr;</button>
            </div>

            <div className="cost-card">
              <div>
                <span className="card-mini-tag">NUMBERS</span>
                <h3 className="card-title">Figures nobody fully trusts</h3>
                <h4 className="card-sub-title">Your Shopify, POS, and marketplace sales all live apart.</h4>
                <p className="card-desc">Month-end is a manual copy-and-paste job, and the final number still feels uncertain.</p>
              </div>
              <button className="card-btn">Where this breaks &rarr;</button>
            </div>

            <div className="cost-card">
              <div>
                <span className="card-mini-tag">SCALING</span>
                <h3 className="card-title">Outgrowing the setup that used to work</h3>
                <h4 className="card-sub-title">You started lean, Shopify and a spreadsheet doing everything.</h4>
                <p className="card-desc">The team, warehouse, and second location arrived. The setup underneath never got rebuilt.</p>
              </div>
              <button className="card-btn">Where this breaks &rarr;</button>
            </div>

            <div className="cost-card highlight-card">
              <div>
                <span className="card-mini-tag">YOU</span>
                <h3 className="card-title">You are the glue holding it together</h3>
                <h4 className="card-sub-title">You are the glue between your own systems.</h4>
                <p className="card-desc">When something breaks between tools, it ends up on your desk because nobody else owns it.</p>
              </div>
              <button className="card-btn">Where this breaks &rarr;</button>
            </div>

            <div className="cost-card">
              <div>
                <span className="card-mini-tag">TIME</span>
                <h3 className="card-title">Hours every week spent retyping the same numbers</h3>
                <h4 className="card-sub-title">Sales get entered once on your POS, then again in a spreadsheet.</h4>
                <p className="card-desc">Then manually re-keyed into Xero or QuickBooks. One typo becomes next month's bad decision.</p>
              </div>
              <button className="card-btn">Where this breaks &rarr;</button>
            </div>
          </div>

          <div className="cost-black-bar">
            <p className="black-bar-text">
              "It is Tuesday, 4:42pm. A customer buys the last of a line on your website. It sold in-store an hour ago, but the website never knew. Now you are refunding a sale you cannot fulfil, and that customer will not be back. None of this is a software fault. Each tool does its job. The cost lives in the space between them."
            </p>
            <span className="black-bar-subtext">The pattern MYT sees across multi-channel retail and wholesale</span>
          </div>
        </section>
        
        <section className="how-we-work-section">
          <div className="work-header">
            <span className="work-top-tag">&mdash; HOW WE WORK</span>
            <h2 className="work-main-title">From messy systems to decisions you trust.</h2>
            <p className="work-subtitle">We start by understanding how your business runs, then build what it actually needs.</p>
          </div>

          <div className="work-steps-container">
            <div className="work-step-card">
              <span className="step-num">01</span>
              <h3 className="step-title title-black">Map</h3>
              <p className="step-desc">We find where it breaks.</p>
              <div className="step-highlight-tag">System and data map</div>
              <span className="step-time">Within 2 weeks</span>
            </div>

            <div className="work-step-card">
              <span className="step-num">02</span>
              <h3 className="step-title title-teal">Connect</h3>
              <p className="step-desc">Your systems start talking.</p>
              <div className="step-highlight-tag">Working data flows</div>
              <span className="step-time">Week 2 to 4</span>
            </div>

            <div className="work-step-card">
              <span className="step-num">03</span>
              <h3 className="step-title title-orange">Clear</h3>
              <p className="step-desc">Numbers you can finally trust.</p>
              <div className="step-highlight-tag">Metrics you can trust</div>
              <span className="step-time">Day 30 to 60</span>
            </div>

            <div className="work-step-card">
              <span className="step-num">04</span>
              <h3 className="step-title title-black">Extend</h3>
              <p className="step-desc">A foundation that scales.</p>
              <div className="step-highlight-tag">Scalable foundation</div>
              <span className="step-time">Day 60 to 90</span>
            </div>

            <div className="work-step-card green-bg-card">
              <span className="step-num">05</span>
              <h3 className="step-title title-green">Embed</h3>
              <p className="step-desc">Your team owns it. We stand behind it.</p>
              <div className="step-highlight-tag">Trained team, owned system</div>
              <span className="step-time">Day 90</span>
            </div>
          </div>

          <div className="work-yellow-alert-box">
            <p className="work-alert-text">
              Five stages, one output each. The result is a business you understand, not another dashboard nobody maintains.
            </p>
          </div>
        </section>

        <section className="comperision-section">
          <div className="comparision-header">
            <span className="comparision-top-tag"> &mdash; What changes </span>
            <h2 className="comparision-main-tag">What your business looks like before and after.</h2>
            <p className="comparision-subtitle">Not what we hope will happen. These are the specific changes clients tell us they notice first.</p>
          </div>

          <div className="comp-table-box">
            <div className="comp-table-header">
              <div className="header-left"> BEFORE MYT</div>
              <div className="header-right"> AFTER MYT</div>
            </div>

            <div className="comp-row">
              <div className="comp-col-left">
                <span className="comp-mini-tag">STOCK</span>
                <p className="comp-text">Your website sold the last three units of your best-seller at 11am. Your warehouse sold them at 10am. You found out at packing.</p>
              </div>
              <div className="comp-col-right">
                <span className="comp-mini-tag">STOCK</span>
                <p className="comp-text">Every channel knows the moment stock moves. You stop overselling. You stop apologising.</p>
              </div>
            </div>

            <div className="comp-row highlidhted-row">
              <div className="comp-col-left row-pink-bg">
                <span className="comp-mini-tag">You</span>
                <p className="comp-text">You are the glue between your own systems. When something breaks between tools, it ends up on your desk.</p>
              </div>
              <div className="comp-col-right row-green-bg">
                <span className="comp-mini-tag">YOU</span>
                <p className="comp-text">You stopped being the glue. The systems own it now. You are back to running the business, not its gaps.</p>
              </div>
            </div>

            <div className="comp-row">
              <div className="comp-col-left">
                <span className="comp-mini-tag">AI</span>
                <p className="comp-text">You bolt AI on and it gives confident, wrong answers, because it is reading three systems that disagree.</p>
              </div>
              <div className="comp-col-right">
                <span className="comp-mini-tag">AI</span>
                <p className="comp-text">AI reads one source of truth, so it is finally right often enough to be worth using.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="why-it-works-section">
          <div className="why-left-content">
            <span className="why-top-tag">&mdash; WHY IT WORKS</span>
            <h2 className="why-main-title">The software was never the problem.</h2>
            <p className="why-p">Hemal has watched the same pattern across multi-channel retail and wholesale: each tool does its job, but nobody owns the space between them.</p>
            <p className="why-p">He also runs Jewelxy, a live commerce business, tested against a real P&L, not just consulting engagements.</p>
            <p className="why-p">He is vendor-neutral because he resells no software. Keeping what you have is a diagnosis, not a sale.</p>

            <div className="software-tags-container">
              {['Shopify', 'QuickBooks', 'Xero', 'Odoo', 'Power BI', 'ERPNext', 'Zoho'].map((tag, i) => (
                <span key={i} className="software-tag">{tag}</span>
              ))}
            </div>
            <p className="tags-bottom-text">We connect them. We do not replace them.</p>
          </div>

          <div className="why-right-content">
            <div className="quote-black-card">
              <p className="quote-text">
                "I have never once found the software was the real problem. It is always the gaps between systems, the bit nobody owns, so the bit I fix."
              </p>
              <span className="quote-author">Hemal Soni &bull; Chief Systems Architect &bull; MYT Digital</span>
            </div>

            <div className="stats-container">
              <div className="stat-box">
                <span className="stat-number">95%</span>
                <p className="stat-desc">of enterprise AI pilots delivered no measurable return on P&L</p>
                <span className="stat-source">MIT Project NANDA &bull; July 2025</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">60%</span>
                <p className="stat-desc">of AI projects without AI-ready data will be abandoned</p>
                <span className="stat-source">Gartner &bull; February 2025</span>
              </div>
            </div>
            <p className="stats-bottom-note">AI built on disconnected data amplifies errors. Clean data comes first.</p>
          </div>
        </section>

        <section className="direction-section">
          <div className="direction-header">
            <span className="direction-top-tag">&mdash; THE THREE DIRECTION</span>
            <h2 className="direction-main-title">The same clean data works in three directions.</h2>
            <p className="directin-subtitle">
              AI can run your business, recommend your business, and act for your business. All three stand on the same clean data.
            </p>
          </div>

          <div className="direction-grid">
            <div className="direction-card card-inward">
              <span className="dir-mini-tag text-teal">INWARD</span>
              <h3 className="dir-title">AI RUNS YOUR OPRATION</h3>
              <p className="dir-desc">AI can automate the repeat work and answer questions accurately, because it is reading numbers it can trust.</p>
              <a href="#" className="dir-link">Why AI projects fail &rarr;</a>
            </div>
            <div className="direction-card card-outward">
              <span className="dir-mini-tag text-orange">OUTWARD</span>
              <h3 className="dir-title">AI recommends your business</h3>
              <p className="dir-desc">When customers ask ChatGPT or Gemini for a supplier, the businesses AI can read clearly become the default answer.</p>
              <a href="#" className="dir-link link-orange">Get recommended by AI &rarr;</a>
            </div>
            <div className="direction-card card-forward">
              <span className="dir-mini-tag text-teal">Forward</span>
              <h3 className="dir-title">AI agents act for your business</h3>
              <p className="dir-desc">Agents can answer, chase, and complete bounded work on your behalf, with approval gates, once the data they act on is trustworthy.</p>
              <a href="#" className="dir-link">How we build agents &rarr;</a>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <div className="faq-header">
            <span className="faq-top-tag">&mdash; COMMON QUESTIONS</span>
            <h2 className="faq-main-title">
              <span className="yellow-bg-text">What people ask before they book.</span>
            </h2>
          </div>

          <div className="faq-accordion-container">
            {faqData.map((item, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="faq-item-block">
                  <div 
                    className="faq-row" 
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                  >
                    <span className="faq-question">{item.q}</span>
                    <span className="faq-plus-icon">{isOpen ? "−" : "+"}</span>
                  </div>
                  {isOpen && (
                    <div className="faq-answer-block">
                      <p className="faq-answer-text">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="in-short-section">
          <div className="in-short-box">
            <span className="short-tag"> IN SHORT</span>
            <ul className="short-list">
              <li>
                <span className="yellow-dot">&bull;</span>
                Disconnected systems leak money in three places: wasted hours, lost sales, and numbers you cannot trust.
              </li>
              <li>
                <span className="yellow-dot">&bull;</span>
                You probably do not need new software. You need the tools you own to talk to each other.
              </li>
              <li>
                <span className="yellow-dot">&bull;</span>
                AI only works once the data underneath it is clean. MIT found that 95% of enterprise AI pilots delivered no measurable return on P&L, and the cause was almost never the model. (July 2025)
              </li>
              <li>
                <span className="yellow-dot">&bull;</span>
                The same clean, connected data lets AI run your operations, get your business recommended, and power AI agents that act on your behalf.
              </li>
            </ul>
          </div>
        </section>

        <Footer />
    </div>
  )
}

export default App;