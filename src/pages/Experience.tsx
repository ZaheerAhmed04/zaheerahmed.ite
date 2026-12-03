import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      role: 'Summer School Intern — AI (Agentic, GenAI)',
      organization: 'IIT Jammu — I3C Lab, in collaboration with Techible',
      duration: '10 June 2026 – 10 August 2026',
      responsibilities: [
        'Completed hands-on training and practical assignments in AI, LLMs, AI agents and workflow automation.',
        'Built automation workflows and AI solutions using n8n, Gemini, Vapi, ElevenLabs, Hugging Face, LangChain and CrewAI.',
        'Developed Telegram / AI bots, voice assistants, AI pipelines and automated workflows using APIs and third-party services.',
        'Completed work in Python, Google Colab, Hugging Face pipelines and LLM application development.',
        'Participated in an AI First Hackathon and developed final capstone projects focused on automation and agentic systems.',
        'Completed technical courses through n8n Academy, Anthropic Academy and Hugging Face.',
      ],
      featured: true,
    },
    {
      role: 'Web Development Team Member',
      organization: 'Baba Ghulam Shah Badshah University (BGSBU)',
      duration: 'August 2025 – May 2026',
      responsibilities: [
        'Led frontend development tasks for the live official BGSBU University website used by thousands.',
        'Designed and implemented responsive UI components to improve accessibility and user experience.',
        'Collaborated with developers and university stakeholders across requirements, design, testing and deployment.',
        'Received a formal Certificate of Appreciation for significant voluntary contributions.',
      ],
      featured: true,
    },
    {
      role: 'Summer School Intern — Cybersecurity',
      organization: 'IIT Jammu — I3C Lab, in collaboration with Techible',
      duration: 'June 2025 – August 2025',
      responsibilities: [
        'Completed a structured, project-based summer school in secure software development and network safety.',
        'Worked with mentors on real-world, industry-style projects aligned with OWASP principles.',
        'Built experience in the IIT Jammu mentorship model, hackathons and career-readiness modules.',
      ],
    },
    {
      role: 'Cybersecurity Intern',
      organization: 'Cyber Gyan (C-DAC Noida), Remote',
      duration: 'January 2025 – March 2025',
      responsibilities: [
        'Conducted structured security analysis and threat-aware application design.',
        'Applied secure coding practices and strengthened understanding of web vulnerability prevention.',
      ],
    },
  ];

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">Career Timeline</p>
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Experience</h1>
          <p className="text-lg text-gray-600">Internships and professional work spanning AI, workflow automation, full-stack development and cybersecurity.</p>
        </div>
        <div className="space-y-6">
          {experiences.map((exp) => (
            <article key={`${exp.role}-${exp.duration}`} className={`rounded-xl border p-6 sm:p-8 ${exp.featured ? 'border-blue-200 bg-blue-50/40 shadow-sm' : 'border-gray-200 bg-white'}`}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h2 className="mb-2 text-xl font-bold text-gray-900">{exp.role}</h2>
                  <div className="flex items-start gap-2 text-gray-700"><Briefcase className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" /><span>{exp.organization}</span></div>
                </div>
                <div className="flex flex-shrink-0 items-center gap-2 text-sm text-gray-600"><Calendar className="h-4 w-4" /><span>{exp.duration}</span></div>
              </div>
              <ul className="mt-5 space-y-2 border-l-2 border-blue-200 pl-5">
                {exp.responsibilities.map((responsibility) => <li key={responsibility} className="text-sm leading-relaxed text-gray-600">• {responsibility}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
