"use client";

import { Home as HomeIcon, User, LayoutList, FileText, Mail, ExternalLink, MapPin, Code, Server, Database, Wrench, GraduationCap, Menu, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import ContactForm from '@/components/ContactForm';

const Github = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Instagram = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const [profile, setProfile] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
  const BASE_URL = API_URL.replace('/api', '');

  useEffect(() => {
    async function fetchData() {
      try {
        const [profileRes, projectsRes, skillsRes] = await Promise.all([
          fetch(`${API_URL}/profile/`, { cache: 'no-store' }),
          fetch(`${API_URL}/projects/`, { cache: 'no-store' }),
          fetch(`${API_URL}/skills/`, { cache: 'no-store' })
        ]);

        const profileData = await profileRes.json();
        setProfile(profileData[0]); 
        setProjects(await projectsRes.json());
        setSkills(await skillsRes.json());
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [API_URL]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-teal-400 animate-pulse font-medium tracking-widest text-lg">INITIALIZING...</div>
      </div>
    );
  }

  if (!profile) return <div className="text-white text-center mt-20">Failed to load database.</div>;

  const groupedSkills = {
    frontend: skills.filter((s: any) => s.category === 'frontend'),
    backend: skills.filter((s: any) => s.category === 'backend'),
    database: skills.filter((s: any) => s.category === 'database'),
    tools: skills.filter((s: any) => s.category === 'tools'),
  };

  return (
    <main className="min-h-screen lg:grid lg:grid-cols-[280px_1fr] bg-neutral-950 text-neutral-50 selection:bg-teal-500 selection:text-white scroll-smooth">
      
      <div className="lg:hidden fixed top-0 left-0 w-full bg-neutral-950/80 backdrop-blur-md z-40 border-b border-neutral-900 p-4 flex items-center justify-between">
        <button 
          onClick={() => setIsMobileMenuOpen(true)} 
          className="p-2 text-neutral-300 hover:text-teal-400 transition-colors rounded-lg"
          aria-label="Open Menu"
        >
          <Menu size={28} />
        </button>
        <span className="font-bold text-lg tracking-wide">{profile.name}</span>
        <div className="w-10"></div>
      </div>

      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside className={`fixed top-0 left-0 z-50 h-[100dvh] w-[280px] transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:sticky lg:translate-x-0 lg:transition-none lg:w-full lg:z-10 bg-neutral-950 border-r border-neutral-900 p-8 flex flex-col items-center lg:items-start gap-8 overflow-y-auto`}>
        
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden absolute top-6 right-6 p-2 text-neutral-500 hover:text-teal-400 bg-neutral-900 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-40 h-40 rounded-full border-4 border-neutral-800 shadow-[0_0_40px_rgba(45,212,191,0.1)] overflow-hidden shrink-0 mx-auto lg:mx-0 mt-8 lg:mt-0"
        >
          {profile.profile_image && (
            <Image 
              src={profile.profile_image.startsWith('http') ? profile.profile_image : `${BASE_URL}${profile.profile_image}`} 
              alt={profile.name} 
              fill 
              className="object-cover" 
              priority 
              unoptimized={true}
              sizes="(max-width: 768px) 160px, 160px"
            />
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-4 w-full justify-center lg:justify-start"
        >
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-neutral-900 rounded-full border border-neutral-800 hover:border-teal-400 hover:text-teal-400 transition-colors">
              <Github size={18} />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-neutral-900 rounded-full border border-neutral-800 hover:border-teal-400 hover:text-teal-400 transition-colors">
              <Linkedin size={18} />
            </a>
          )}
          <a href="https://www.instagram.com/naveenlars" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-neutral-900 rounded-full border border-neutral-800 hover:border-teal-400 hover:text-teal-400 transition-colors">
            <Instagram size={18} />
          </a>
        </motion.div>

        <motion.nav 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 w-full pt-4 border-t border-neutral-900"
        >
          <motion.a variants={fadeInUp} href="#home" onClick={() => setIsMobileMenuOpen(false)} className="group flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <HomeIcon size={20} className="group-hover:text-teal-400 transition-colors" />
            <span className="font-medium tracking-wide">Home</span>
          </motion.a>
          <motion.a variants={fadeInUp} href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="group flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <LayoutList size={20} className="group-hover:text-teal-400 transition-colors" />
            <span className="font-medium tracking-wide">Projects</span>
          </motion.a>
          <motion.a variants={fadeInUp} href="#about" onClick={() => setIsMobileMenuOpen(false)} className="group flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <User size={20} className="group-hover:text-teal-400 transition-colors" />
            <span className="font-medium tracking-wide">About Me</span>
          </motion.a>
          
          <motion.a variants={fadeInUp} href={profile.resume || '#'} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="group flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <FileText size={20} className="group-hover:text-teal-400 transition-colors" />
            <span className="font-medium tracking-wide">Download Resume</span>
          </motion.a>

          <motion.a variants={fadeInUp} href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="group flex items-center gap-4 text-neutral-400 hover:text-white transition-colors">
            <Mail size={20} className="group-hover:text-teal-400 transition-colors" />
            <span className="font-medium tracking-wide">Contact</span>
          </motion.a>
        </motion.nav>
      </aside>

      <div className="bg-neutral-950 px-8 pt-28 pb-16 lg:px-20 lg:py-24 space-y-32 max-w-5xl">
        
        <motion.section 
          id="home" 
          className="space-y-4 scroll-mt-24 lg:scroll-mt-0"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I'm <span className="text-teal-400">{profile.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-neutral-400 font-medium tracking-wide">
            {profile.title}
          </h2>
          {profile.location && (
            <p className="flex items-center gap-2 text-neutral-500 pt-2">
              <MapPin size={18} /> {profile.location}
            </p>
          )}
        </motion.section>

        <motion.section 
          id="projects" 
          className="space-y-10 scroll-mt-24 lg:scroll-mt-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold flex items-center gap-3 border-b border-neutral-900 pb-4">
            <LayoutList size={28} className="text-teal-400" /> 
            Projects
          </motion.h2>
          
          <div className="flex flex-col gap-8">
            {projects.length === 0 ? (
              <p className="text-neutral-500 italic">No projects found.</p>
            ) : (
              projects.map((project: any) => (
                <motion.div 
                  key={project.id} 
                  variants={fadeInUp}
                  className="group flex flex-col md:flex-row bg-neutral-900 rounded-2xl border border-neutral-800 hover:border-teal-400/50 transition-all overflow-hidden"
                >
                  {project.images?.length > 0 && (
                    <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden border-b md:border-b-0 md:border-r border-neutral-800 shrink-0">
                      <Image 
                        src={project.images[0].image.startsWith('http') ? project.images[0].image : `${BASE_URL}${project.images[0].image}`} 
                        alt={project.title} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        unoptimized={true} 
                      />
                    </div>
                  )}
                  <div className="p-6 md:p-8 flex flex-col flex-1">
                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                      {project.title}
                    </h4>
                    <div className="flex gap-2 flex-wrap mb-4">
                      {project.technologies.map((tech: string) => (
                        <span key={tech} className="text-xs font-mono text-teal-300 bg-teal-400/10 px-2 py-1 rounded border border-teal-800/30">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-neutral-400 leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>
                    <div className="flex gap-4 pt-4 border-t border-neutral-800/50">
                      {project.github_link && (
                        <a href={project.github_link} target="_blank" className="text-sm font-semibold hover:text-teal-400 flex items-center gap-2 transition-colors">
                          <Github size={16} /> Code
                        </a>
                      )}
                      {project.live_link && (
                        <a href={project.live_link} target="_blank" className="text-sm font-semibold hover:text-teal-400 flex items-center gap-2 transition-colors">
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.section>

        <motion.section 
          id="about" 
          className="space-y-10 scroll-mt-24 lg:scroll-mt-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-3xl font-bold flex items-center gap-3 border-b border-neutral-900 pb-4">
            <User size={28} className="text-teal-400" /> 
            About Me
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            
            <motion.div variants={fadeInUp} className="space-y-10">
              
              <div className="space-y-6">
                <p className="text-neutral-300 leading-relaxed text-lg whitespace-pre-wrap bg-neutral-900/50 p-6 rounded-2xl border border-neutral-800">
                  {profile.bio}
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <GraduationCap size={22} className="text-teal-400" /> Education
                </h3>
                
                <div className="space-y-4">
                  <div className="bg-neutral-900/50 p-5 rounded-2xl border border-neutral-800 border-l-2 border-l-teal-400 hover:bg-neutral-900 transition-colors">
                    <h4 className="text-lg font-bold text-white">Bachelor of Science [Data Science]</h4>
                    <p className="text-teal-300 text-sm font-mono mt-1">Graduated - July 2025</p>
                    <p className="text-neutral-400 mt-2 text-sm leading-relaxed">
                      Kakaraparthi Bhavanarayana College <br/>
                      <span className="text-neutral-500">Vijayawada Krishna University</span>
                    </p>
                  </div>

                  <div className="bg-neutral-900/50 p-5 rounded-2xl border border-neutral-800 hover:bg-neutral-900 transition-colors">
                    <h4 className="text-lg font-bold text-white">Intermediate</h4>
                    <p className="text-neutral-400 mt-2 text-sm">
                      Sri Sadhana Jr College <br/>
                      <span className="text-neutral-500">Markapur, AP</span>
                    </p>
                  </div>

                  <div className="bg-neutral-900/50 p-5 rounded-2xl border border-neutral-800 hover:bg-neutral-900 transition-colors">
                    <h4 className="text-lg font-bold text-white">SSC</h4>
                    <p className="text-neutral-400 mt-2 text-sm">
                      ABM High School <br/>
                      <span className="text-neutral-500">Markapur, AP</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-4 border-b border-neutral-900 pb-2">Technical Skills</h3>
              
              {groupedSkills.frontend?.length > 0 && (
                <div className="bg-neutral-900/30 p-5 rounded-2xl border border-neutral-800/50">
                  <h4 className="text-sm text-neutral-500 font-bold mb-3 flex items-center gap-2 uppercase tracking-wider"><Code size={14}/> Frontend</h4>
                  <div className="flex flex-wrap gap-2">
                    {groupedSkills.frontend.map((skill: any) => (
                      <span key={skill.id} className="bg-neutral-900 border border-neutral-700 px-3 py-1.5 rounded-lg text-sm text-neutral-300 shadow-sm">{skill.name}</span>
                    ))}
                  </div>
                </div>
              )}

              {groupedSkills.backend?.length > 0 && (
                <div className="bg-neutral-900/30 p-5 rounded-2xl border border-neutral-800/50">
                  <h4 className="text-sm text-neutral-500 font-bold mb-3 flex items-center gap-2 uppercase tracking-wider"><Server size={14}/> Backend</h4>
                  <div className="flex flex-wrap gap-2">
                    {groupedSkills.backend.map((skill: any) => (
                      <span key={skill.id} className="bg-neutral-900 border border-neutral-700 px-3 py-1.5 rounded-lg text-sm text-neutral-300 shadow-sm">{skill.name}</span>
                    ))}
                  </div>
                </div>
              )}

              {groupedSkills.database?.length > 0 && (
                <div className="bg-neutral-900/30 p-5 rounded-2xl border border-neutral-800/50">
                  <h4 className="text-sm text-neutral-500 font-bold mb-3 flex items-center gap-2 uppercase tracking-wider"><Database size={14}/> Database</h4>
                  <div className="flex flex-wrap gap-2">
                    {groupedSkills.database.map((skill: any) => (
                      <span key={skill.id} className="bg-neutral-900 border border-neutral-700 px-3 py-1.5 rounded-lg text-sm text-neutral-300 shadow-sm">{skill.name}</span>
                    ))}
                  </div>
                </div>
              )}

              {groupedSkills.tools?.length > 0 && (
                <div className="bg-neutral-900/30 p-5 rounded-2xl border border-neutral-800/50">
                  <h4 className="text-sm text-neutral-500 font-bold mb-3 flex items-center gap-2 uppercase tracking-wider"><Wrench size={14}/> Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {groupedSkills.tools.map((skill: any) => (
                      <span key={skill.id} className="bg-neutral-900 border border-neutral-700 px-3 py-1.5 rounded-lg text-sm text-neutral-300 shadow-sm">{skill.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          id="contact" 
          className="space-y-8 scroll-mt-24 lg:scroll-mt-0 pb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold flex items-center gap-3 border-b border-neutral-900 pb-4">
            <Mail size={28} className="text-teal-400" /> 
            Get In Touch
          </h2>
          
          <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800">
            <ContactForm />
          </div>
        </motion.section>

      </div>
    </main>
  );
}