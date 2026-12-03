import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Code, Workflow } from 'lucide-react';

export function Services() {
  const services = [
    { icon: Bot, title: 'AI & LLM Applications', description: 'LLM-powered assistants and agent workflows using modern APIs and agent frameworks.', features: ['Prompt engineering', 'AI agent workflows', 'Gemini / Claude integration', 'Hugging Face pipelines'] },
    { icon: Workflow, title: 'Workflow Automation', description: 'Reliable automation and bot experiences that connect services and reduce repetitive work.', features: ['n8n workflows', 'Telegram / AI bots', 'Voice assistants', 'Third-party API integration'] },
    { icon: Code, title: 'Full-Stack Web Development', description: 'Responsive, maintainable web products with React.js, Node.js and SQL-backed APIs.', features: ['Responsive React interfaces', 'Node.js & Express APIs', 'Database integration', 'Deployment & optimisation'] },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">What I can contribute</p>
          <h1 className="mb-6 text-4xl font-bold text-gray-900 sm:text-5xl">AI, automation and full-stack development</h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-600">Available for opportunities involving AI-driven applications, workflow automation and responsive web engineering.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700">Start a Conversation <ArrowRight className="h-5 w-5" /></Link>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-3 sm:px-6 lg:px-8">
          {services.map((service) => { const Icon = service.icon; return (
            <article key={service.title} className="flex h-full flex-col rounded-2xl border border-gray-200 p-8 transition hover:border-blue-300 hover:shadow-xl">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50"><Icon className="h-7 w-7 text-blue-600" /></div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">{service.title}</h2>
              <p className="mb-6 flex-grow text-gray-600">{service.description}</p>
              <ul className="space-y-3">{service.features.map((feature) => <li key={feature} className="text-sm text-gray-700">• {feature}</li>)}</ul>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-bold text-blue-600">Discuss a project <ArrowRight className="h-4 w-4" /></Link>
            </article>
          ); })}
        </div>
      </section>
    </div>
  );
}
