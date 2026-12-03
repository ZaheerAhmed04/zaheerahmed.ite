import { Link } from 'react-router-dom';
import { ArrowRight, Award, Bot, Briefcase, ChevronDown, Code, FileText, Shield } from 'lucide-react';

export function Home() {
  const skillGroups = [
    {
      title: 'AI / Agentic Systems',
      icon: Bot,
      tone: 'blue',
      skills: ['LLMs', 'AI Agents', 'LangChain', 'CrewAI', 'n8n', 'Prompt Engineering'],
    },
    {
      title: 'AI Tools & APIs',
      icon: Award,
      tone: 'purple',
      skills: ['Google Gemini', 'Hugging Face', 'Vapi', 'ElevenLabs', 'Claude AI', 'Google Colab'],
    },
    {
      title: 'Full-Stack Development',
      icon: Code,
      tone: 'green',
      skills: ['React.js', 'Node.js', 'Express.js', 'JavaScript', 'MySQL', 'REST APIs'],
    },
  ];

  const highlights = [
    { icon: Bot, title: 'Agentic AI', description: 'LLM apps, AI agents, bots and voice assistants', count: 'AI', label: 'Internship' },
    { icon: Code, title: 'Full-Stack', description: 'Production React and Node.js web experiences', count: 'BGSBU', label: 'Live Product' },
    { icon: Briefcase, title: 'Experience', description: 'IIT Jammu, Techible, C-DAC and BGSBU', count: '4', label: 'Experiences' },
    { icon: Shield, title: 'Cybersecurity', description: 'Secure software and vulnerability awareness', count: '2', label: 'Programs' },
  ];

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-blue-100 opacity-30 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-violet-100 opacity-30 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Available for opportunities
              </div>
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">Zaheer Ahmed</h1>
              <h2 className="mb-6 text-2xl font-semibold text-gray-900 sm:text-3xl lg:text-4xl">AI / GenAI &amp; LLM Enthusiast</h2>
              <p className="mx-auto mb-4 max-w-xl text-lg text-gray-600 sm:text-xl lg:mx-0">
                Final-year B.Tech IT student building practical AI systems and full-stack web applications.
              </p>
              <p className="mx-auto mb-8 max-w-xl text-base text-gray-600 lg:mx-0">
                Hands-on experience with n8n, LangChain, CrewAI, Gemini, Vapi, ElevenLabs and Hugging Face, alongside React.js and Node.js.
              </p>
              <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <Link to="/projects" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 hover:shadow-lg">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="/Assets/Zaheer Ahmed CV.pdf" download className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-6 py-3 font-medium text-gray-900 transition hover:border-blue-600 hover:text-blue-600">
                  <FileText className="h-4 w-4" /> Download Resume
                </a>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-gray-200 pt-8 text-center lg:text-left">
                <div><p className="text-3xl font-bold text-gray-900">2027</p><p className="text-sm text-gray-600">B.Tech Graduate</p></div>
                <div><p className="text-3xl font-bold text-gray-900">I3C</p><p className="text-sm text-gray-600">IIT Jammu</p></div>
                <div><p className="text-3xl font-bold text-gray-900">AI</p><p className="text-sm text-gray-600">Career Focus</p></div>
              </div>
            </div>
            <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 rotate-6 scale-105 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 opacity-10" />
                <div className="relative rounded-2xl bg-white p-2 shadow-2xl">
                  <img src="/Assets/zaheer.jpeg" alt="Zaheer Ahmed" className="h-64 w-64 rounded-xl object-cover sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
                </div>
                <div className="absolute -bottom-4 -right-4 flex items-center gap-2 rounded-xl border-4 border-white bg-white px-4 py-3 shadow-lg">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-green-500" />
                  <span className="text-sm font-semibold text-gray-900">Open to Work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce sm:block"><ChevronDown className="h-6 w-6 text-gray-400" /></div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-6 transition hover:border-blue-300 hover:shadow-lg">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100"><Icon className="h-6 w-6 text-blue-600" /></div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mb-4 text-sm text-gray-600">{item.description}</p>
                <div className="flex items-baseline gap-2"><span className="text-2xl font-bold text-blue-600">{item.count}</span><span className="text-sm text-gray-600">{item.label}</span></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">Technical Expertise</h2>
            <p className="text-lg text-gray-600">AI and agentic development, modern full-stack engineering, and secure application practices.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="rounded-xl border border-gray-200 bg-white p-8 transition hover:shadow-xl">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100"><Icon className="h-5 w-5 text-blue-600" /></div>
                    <h3 className="text-xl font-semibold text-gray-900">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => <span key={skill} className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700">{skill}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-700 p-8 shadow-xl sm:p-12">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">Ready to build intelligent products?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">Seeking opportunities in AI / LLM development, workflow automation, and full-stack web engineering.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 font-semibold text-blue-600 shadow-lg">Get in Touch <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/projects" className="inline-flex items-center rounded-lg border-2 border-blue-400 bg-blue-700 px-8 py-4 font-semibold text-white">View My Work</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
