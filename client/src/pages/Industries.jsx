import { Link } from 'react-router-dom';
import { CtaBand } from '../components/Sections';
import { services } from '../data/services';
const industries = [
  ['Manufacturing', 'A production team could connect material availability, work orders and quality checks in a shared operations view.', ['business-operations', 'custom-software']],
  ['Distribution & Wholesale', 'A distributor could explore order tracking, stock visibility and supplier workflows across locations.', ['business-operations', 'api-integrations']],
  ['Construction', 'A project team could organize site updates, document review, task handoffs and progress reporting.', ['custom-software', 'ai-automation']],
  ['Logistics', 'A logistics operation could bring dispatch status, delivery updates and exception handling into one workflow.', ['business-operations', 'api-integrations']],
  ['Retail', 'A retailer could connect product, stock and sales information to simplify day-to-day decisions.', ['business-operations', 'custom-software']],
  ['Professional Services', 'A service firm could coordinate enquiries, client onboarding, project tasks and follow-up.', ['custom-software', 'website-development']],
  ['Other growing businesses', 'A team with spreadsheet-heavy or disconnected processes could identify one high-friction workflow to improve first.', ['support-consulting', 'ai-automation']],
];
export default function Industries() { return <main className="inner-page"><section className="inner-hero section"><div className="container"><p className="eyebrow">Industries and workflows</p><h1>Different businesses. <em>Different ways of working.</em></h1><p>We learn the context before proposing a solution. These examples are possible use cases, not claims about completed client projects.</p></div></section><section className="industry-detail-list section section-tint"><div className="container">{industries.map(([name, example, slugs]) => <article className="industry-detail" key={name}><div><span className="concept-label">Illustrative use case</span><h2>{name}</h2><p>{example}</p></div><div className="industry-service-links"><b>Related services</b>{slugs.map((slug) => { const service = services.find((item) => item.slug === slug); return <Link to={`/services/${slug}`} key={slug}>{service.title} ↗</Link>; })}</div></article>)}</div></section><CtaBand /></main>; }
