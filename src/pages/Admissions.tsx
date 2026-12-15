import { useState } from 'react'
import { CheckCircle, FileText, Calendar, Phone } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
// IMPORTANT: Adjust this import path depending on where you saved ApplicationModal.tsx
import ApplicationModal from '../components/ApplicationModal' 

const levels = [
  {
    id: 'early',
    label: 'Foundation Class',
    grades: 'Play Group, Pre-Primary 1 & 2',
    ages: 'Ages 4 – 6',
    image: '/images/admission/early-childhood.jpeg',
    desc: 'A nurturing, play-based environment where young learners develop language, numeracy, creativity and social skills through the CBE pre-primary framework.',
    requirements: ['Birth certificate (copy)', 'Passport-size photograph', 'Medical report', 'Previous school report (if any)', 'Completed application form'],
  },
  {
    id: 'primary',
    label: 'Primary',
    grades: 'Grade 1 – 6',
    ages: 'Ages 6 – 13',
    image: '/images/admission/primary.jpeg',
    desc: 'Our primary programme delivers a rigorous, integrated CBE curriculum that builds strong foundations in literacy, numeracy, sciences and social studies alongside character formation.',
    requirements: ['Birth certificate (copy)', 'Passport-size photograph', 'Previous school reports (last 2 terms)', 'Transfer letter (for transfers)', 'Completed application form', ],
  },
  {
    id: 'secondary',
    label: 'Junior School',
    grades: 'Grade 7 – 9',
    ages: 'Ages 13 – 16',
    image: '/images/admission/junior-secondary.jpeg',
    desc: 'Our junior school programme prepares students for the senior school pathway through CBE, with specialised teachers, coding classes and leadership development.',
    requirements: ['Birth certificate (copy)', 'Passport-size photograph', 'Grade 6 assessment results', 'Previous school reports', 'Transfer letter & leaving certificate', 'Completed application form'],
  },
]

const steps = [
  { icon: <FileText size={28} />, title: 'Submit Application', desc: 'Fill and submit the application form with all required documents.' },
  { icon: <Calendar size={28} />, title: 'Placement Assessment', desc: 'Your child attends a brief assessment and interview with our admissions team.' },
  { icon: <Phone size={28} />, title: 'Receive Offer', desc: 'We contact you within 5 working days with an admission decision.' },
  { icon: <CheckCircle size={28} />, title: 'Confirm & Enrol', desc: 'Pay the registration fee, collect the uniform list and report on opening day.' },
]

export default function Admissions() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedLevel, setSelectedLevel] = useState('')

  const handleApplyClick = (levelLabel: string) => {
    setSelectedLevel(`Apply for ${levelLabel}`)
    setIsModalOpen(true)
  }

  return (
    <>
    <Helmet>
  <title>Admissions | Mount Moriah International Christian School</title>

  <meta
    name="description"
    content="Admissions are open for Early Childhood, Primary and Junior Secondary. Learn about requirements, procedures and enrollment."
  />
</Helmet>
      <div className="relative h-64 bg-primary-500 flex items-center justify-center text-center"
        style={{
  backgroundImage: "url('/images/admission/admissions-banner.jpeg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}}>
        <div className="absolute inset-0 bg-primary-900/70" />
        <div className="relative z-10">
          <h1 className="font-heading text-4xl font-bold text-white mb-2">Admissions</h1>
          <p className="text-primary-200">Home › Admissions</p>
        </div>
      </div>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-secondary-500 font-semibold text-sm tracking-widest uppercase mb-2">Welcome</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-500 mb-4">Begin the Journey</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We warmly welcome families who share our commitment to faith-based, excellent education. We are currently accepting applications for Foundation Class, Primary and Junior School. Select your child's level below to learn more.
          </p>
        </div>
      </section>

      {/* Level cards */}
      <section className="pb-20 bg-gray-50">
        <div className="w-full max-w-none px-4 sm:px-8 lg:px-14 space-y-10">
          {levels.map((l) => (
            <div key={l.id} id={l.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-2">
              <img src={l.image} alt={l.label} className="w-full h-64 lg:h-auto object-cover" />
              <div className="p-8">
                <span className="inline-block bg-secondary-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded mb-4">
                  {l.grades} · {l.ages}
                </span>
                <h3 className="font-heading text-2xl font-bold text-primary-500 mb-3">{l.label} Admission</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{l.desc}</p>
                <h4 className="font-semibold text-primary-500 mb-3 text-sm">Required Documents</h4>
                <ul className="space-y-1.5 mb-6">
                  {l.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={15} className="text-secondary-500 mt-0.5 shrink-0" /> {r}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handleApplyClick(l.label)}
                  className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                  Apply for {l.label}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-primary-500">
        <div className="w-full max-w-none px-4 sm:px-8 lg:px-14">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-white mb-3">Admission Process</h2>
            <p className="text-primary-200">Simple, transparent and welcoming — here's how to join the Mount Moriah family.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="bg-white/10 rounded-2xl p-6 text-white text-center">
                <div className="w-14 h-14 rounded-full bg-secondary-500 flex items-center justify-center mx-auto mb-4">
                  {s.icon}
                </div>
                <div className="text-4xl font-heading font-bold text-white/20 mb-2">0{i + 1}</div>
                <h4 className="font-heading font-bold text-lg mb-2">{s.title}</h4>
                <p className="text-primary-200 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Application Modal */}
      <ApplicationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        subject={selectedLevel} 
      />
    </>
  )
}