import { Award, Calendar } from 'lucide-react';

export function Certifications() {
  const certifications = [
    { name: 'n8n, Anthropic & Hugging Face Technical Courses', issuer: 'n8n Academy, Anthropic Academy & Hugging Face', year: '2026', description: 'Workflow automation, LLM / agentic AI fundamentals and Hugging Face model pipelines completed through the IIT Jammu I3C–Techible AI Summer School.' },
    { name: 'Live Masterclass on Claude AI', issuer: 'Skill Nation', year: '2026', description: 'Generative AI tools, LLM-based workflows and modern AI-integrated application development.' },
    { name: 'Summer School — Cybersecurity Program', issuer: 'IIT Jammu I3C Lab in collaboration with Techible', year: '2025', description: 'Structured cybersecurity summer school covering secure software development and practical industry-style work.' },
    { name: 'Certificate of Appreciation — University Website Development', issuer: 'Baba Ghulam Shah Badshah University', year: '2026', description: 'Recognition for significant contributions as a core web development team member (2023–27 batch).' },
    { name: 'Cyber Security Internship', issuer: 'C-DAC Noida (Cyber Gyan)', year: '2025', description: 'Remote internship covering structured security analysis and threat-aware application design.' },
    { name: 'Common Internship Test (CIT)', issuer: 'Internship Studio', year: '2025', description: 'Technical and analytical skills certification.' },
  ];

  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-600">Credentials</p>
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Certifications &amp; Achievements</h1>
          <p className="max-w-3xl text-lg text-gray-600">Training and recognition completed across AI, LLM automation, cybersecurity and university web development.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert) => (
            <article key={cert.name} className="rounded-xl border border-gray-200 p-6 transition hover:border-blue-300 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50"><Award className="h-6 w-6 text-blue-600" /></div>
              <h2 className="mb-2 text-lg font-bold text-gray-900">{cert.name}</h2>
              <p className="mb-2 text-sm font-medium text-gray-700">{cert.issuer}</p>
              <div className="mb-4 flex items-center gap-2 text-sm text-gray-500"><Calendar className="h-4 w-4" />{cert.year}</div>
              <p className="border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-600">{cert.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
