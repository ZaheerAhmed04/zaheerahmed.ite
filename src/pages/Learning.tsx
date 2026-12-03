import { Bot, BrainCircuit, Code, Workflow } from 'lucide-react';

export function Learning() {
  const currentFocus = [
    { icon: Bot, title: 'AI Agent Systems', description: 'Building agents and multi-step workflows with LangChain, CrewAI and structured tool integrations.' },
    { icon: Workflow, title: 'Workflow Automation', description: 'Creating n8n automations and connecting bots, voice assistants and third-party APIs.' },
    { icon: BrainCircuit, title: 'LLM Application Development', description: 'Practising prompt engineering, retrieval patterns, model pipelines and Hugging Face applications.' },
    { icon: Code, title: 'Full-Stack Engineering', description: 'Strengthening React.js, Node.js, Express.js, REST APIs and SQL application development.' },
  ];

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">Current Direction</p>
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Learning &amp; Work</h1>
          <p className="text-lg text-gray-600">My current focus is applying AI and full-stack engineering to practical, real-world products.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {currentFocus.map((item) => { const Icon = item.icon; return (
            <article key={item.title} className="flex gap-5 rounded-xl border border-gray-200 p-6">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50"><Icon className="h-5 w-5 text-blue-600" /></div>
              <div><h2 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h2><p className="text-sm leading-relaxed text-gray-600">{item.description}</p></div>
            </article>
          ); })}
        </div>
        <section className="mt-12 rounded-2xl bg-gray-900 p-8 text-white sm:p-10">
          <h2 className="mb-3 text-2xl font-bold">Learning philosophy</h2>
          <p className="max-w-3xl leading-relaxed text-gray-300">I combine structured technical courses with hands-on project work, API integration, debugging and documentation. My goal is to turn emerging AI capabilities into dependable applications and useful workflows.</p>
        </section>
      </div>
    </div>
  );
}
