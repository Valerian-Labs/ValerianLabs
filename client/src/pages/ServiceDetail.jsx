import { Link, Navigate, useParams } from 'react-router-dom';
import { getService, serviceGuidance } from '../data/services';
import { CtaBand } from '../components/Sections';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <Navigate to="/not-found" replace />;
  const guidance = serviceGuidance[slug];
  return <main className="inner-page service-detail-page">
    <section className="inner-hero section"><div className="container"><p className="eyebrow"><Link to="/services">Services</Link> / {service.title}</p><h1>{service.title}</h1><p>{service.short} {service.audience}</p><div className="detail-actions"><Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss this service <span>↗</span></Link><Link className="text-link dark-link" to="/services">All services <span>↗</span></Link></div></div></section>
    <section className="detail-body section section-tint"><div className="container detail-grid"><div><p className="eyebrow">What we can deliver</p><h2>Useful work, <em>clearly scoped.</em></h2><ul className="deliverable-list">{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div><aside className="detail-aside"><span className="concept-label">Illustrative concept</span><h3>A possible use case</h3><p>{service.concept}</p><p className="detail-limit"><b>Planning note:</b> {service.limits}</p></aside></div></section>
    <section className="service-engagement section"><div className="container engagement-grid"><div><p className="eyebrow">How to scope the work</p><h2>Start with the workflow <em>and the constraints.</em></h2><p>{guidance.engagement}</p></div><div className="engagement-inputs"><h3>Useful details to bring</h3><p>{guidance.inputs}</p><Link className="text-link dark-link" to={`/contact?service=${service.slug}`}>Share your project details <span>↗</span></Link></div></div></section>
    <section className="service-faq section section-tint"><div className="container"><p className="eyebrow">{service.title}</p><h2>Questions about <em>this service.</em></h2><div className="faq-list">{guidance.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div></div></section>
    <section className="related-services section"><div className="container"><p className="eyebrow">Related services</p><h2>Connected capabilities for <em>the next step.</em></h2><div className="related-grid">{service.related.map((relatedSlug) => { const related = getService(relatedSlug); return <Link className="related-card" to={`/services/${related.slug}`} key={related.slug}><span>{related.icon}</span><b>{related.title}</b><i>↗</i></Link>; })}</div></div></section><CtaBand />
  </main>;
}
