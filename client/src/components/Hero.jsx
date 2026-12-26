import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { trackEvent } from '../utils/analytics';

export default function Hero() {
  return <section className="hero section"><div className="container hero-grid"><Reveal><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> Digital solutions, built around your business</p><h1>Digital solutions, <em>built around</em> the way you work.</h1><p className="hero-subtitle">Websites, custom software, connected workflows and engineering support shaped around how your business operates.</p><div className="hero-actions"><Link className="button button-primary" to="/contact" onClick={() => trackEvent('primary_cta_click', { location: 'hero' })}>Discuss your project <span>↗</span></Link><Link className="text-link" to="/services">Explore our services <span>↓</span></Link></div><p className="trust-line"><span className="trust-check">✓</span> Based in Raipur, with remote collaboration across Chhattisgarh and India.</p></div></Reveal><Reveal className="reveal-delay"><DashboardMockup /></Reveal></div></section>;
}

function DashboardMockup() {
  return (
    <div className="hero-visual" aria-label="Preview of a connected business platform">
      <div className="visual-glow" />
      <div className="platform-window" aria-label="Illustrative operations dashboard concept">
        <div className="window-bar"><span className="window-brand"><i /> Operations hub · concept</span><span className="window-status"><b /> Preview</span></div>
        <div className="platform-content">
          <div className="platform-heading"><div><small>ILLUSTRATIVE SAMPLE</small><h3>Operations overview</h3></div><span className="avatar" aria-hidden="true">↗</span></div>
          <div className="metric-row">
            <div className="metric"><small>Orders</small><strong>Review queue</strong><span className="neutral">Status overview</span></div>
            <div className="metric"><small>Inventory</small><strong>Stock checks</strong><span className="neutral">Items to review</span></div>
          </div>
          <div className="dashboard-grid">
            <div className="chart-card"><div className="card-title"><span>Workflow view</span><small>Illustrative</small></div><div className="chart"><span className="chart-value">Connected steps <small>sample view</small></span><div className="fake-chart" /></div></div>
            <div className="activity-card"><div className="card-title"><span>Tasks to review</span><small>Example</small></div><ul><li><span className="activity-icon green">↗</span><span><b>Review incoming order</b><small>Order workflow</small></span></li><li><span className="activity-icon purple">＋</span><span><b>Check stock threshold</b><small>Inventory workflow</small></span></li><li><span className="activity-icon orange">!</span><span><b>Confirm supplier update</b><small>Purchasing workflow</small></span></li></ul></div>
          </div>
        </div>
      </div>
      <div className="floating-note note-one"><span>⌁</span><div><b>One connected system</b><small>Built for your workflow</small></div></div>
      <div className="floating-note note-two"><span>✓</span><div><b>Less manual work</b><small>More time to grow</small></div></div>
      <span className="hero-concept-note">Illustrative interface concept</span>
    </div>
  );
}
