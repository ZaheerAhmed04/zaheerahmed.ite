import { BrainCircuit, Briefcase, Code2, GraduationCap, MapPin, ShieldCheck, Sparkles, Workflow } from 'lucide-react';

export function About() {
  const focusAreas = [
    { title: 'Agentic AI & LLMs', description: 'Building AI agents and LLM applications with LangChain, CrewAI, prompt engineering and API integrations.', icon: BrainCircuit },
    { title: 'Workflow Automation', description: 'Creating bots, voice assistants and practical automation workflows with n8n, Gemini, Vapi and ElevenLabs.', icon: Workflow },
    { title: 'Full-Stack Engineering', description: 'Developing responsive React.js interfaces with Node.js, Express.js, REST APIs and SQL databases.', icon: Code2 },
    { title: 'Security Awareness', description: 'Applying secure coding, OWASP fundamentals and vulnerability-aware design across web applications.', icon: ShieldCheck },
  ];

  const skillGroups = [
    { title: 'AI & Automation', skills: ['LLMs', 'AI Agents', 'LangChain', 'CrewAI', 'n8n', 'Hugging Face', 'Gemini', 'Vapi', 'ElevenLabs'] },
    { title: 'Programming & ML', skills: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Prompt Engineering', 'Google Colab'] },
    { title: 'Full-Stack', skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'TypeScript', 'Node.js', 'Express.js', 'MySQL'] },
    { title: 'Tools & Practices', skills: ['Git', 'GitHub', 'VS Code', 'npm', 'Vercel', 'Netlify', 'REST APIs', 'Responsive Design'] },
  ];

  return (
    <section className="min-h-screen bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"><Sparkles className="h-4 w-4" />AI / Full-Stack Engineer</div>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">Building intelligent products with practical engineering.</h1>
            <p className="mb-5 text-lg leading-relaxed text-gray-600">
              I am a final-year B.Tech Information Technology student at Baba Ghulam Shah Badshah University, Rajouri. My experience spans agentic AI, generative AI and LLM application development, full-stack web engineering and cybersecurity.
            </p>
            <p className="mb-8 text-base leading-relaxed text-gray-600">
              During the IIT Jammu I3C Lab Summer School with Techible, I worked with n8n, Hugging Face, LangChain, CrewAI, Gemini, Vapi and ElevenLabs to design AI automation workflows, bots and voice assistants.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/Assets/Zaheer Ahmed CV.pdf" download className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-blue-700">Download CV</a>
              <a href="mailto:zaheerahmed.ite@gmail.com" className="rounded-lg border-2 border-gray-300 px-6 py-3 font-semibold text-gray-900 hover:border-blue-600 hover:text-blue-600">Contact Me</a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-3 shadow-xl">
              <img src="/Assets/zaheer.jpeg" alt="Zaheer Ahmed" className="aspect-square w-full rounded-2xl object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-blue-600" /><span className="text-sm text-gray-700">Poonch, J&amp;K, India</span></div>
          <div className="flex items-center gap-3"><GraduationCap className="h-5 w-5 text-blue-600" /><span className="text-sm text-gray-700">B.Tech IT, BGSBU (2023–2027)</span></div>
          <div className="flex items-center gap-3"><Briefcase className="h-5 w-5 text-blue-600" /><span className="text-sm text-gray-700">AI, Full-Stack &amp; Security</span></div>
        </div>

        <div className="mt-16 text-center"><p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-600">Focus Areas</p><h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">What I build and learn</h2></div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((item) => { const Icon = item.icon; return (
            <article key={item.title} className="rounded-xl border border-gray-200 p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50"><Icon className="h-6 w-6 text-blue-600" /></div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900">{item.title}</h3><p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
            </article>
          ); })}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-gray-200 p-7"><h2 className="mb-6 text-2xl font-bold text-gray-900">Technical Stack</h2>
            <div className="grid gap-6 sm:grid-cols-2">{skillGroups.map((group) => (
              <div key={group.title}><h3 className="mb-3 text-sm font-semibold text-gray-900">{group.title}</h3><div className="flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs text-gray-700">{skill}</span>)}</div></div>
            ))}</div>
          </section>
          <aside className="rounded-2xl border border-gray-200 p-7"><h2 className="mb-6 text-2xl font-bold text-gray-900">Education</h2>
            <div className="space-y-6 border-l-2 border-blue-100 pl-5">
              <div><p className="text-sm font-medium text-blue-600">2023–2027</p><h3 className="mt-1 font-semibold text-gray-900">B.Tech — Information Technology Engineering</h3><p className="mt-1 text-sm text-gray-600">BGSBU, Rajouri, J&amp;K</p></div>
              <div><p className="text-sm font-medium text-blue-600">2021–2023</p><h3 className="mt-1 font-semibold text-gray-900">Higher Secondary — Non Medical</h3><p className="mt-1 text-sm text-gray-600">RUIHSS Poonch</p></div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
