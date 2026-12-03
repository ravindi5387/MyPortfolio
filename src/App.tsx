import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Download, Github, Image as ImageIcon, Linkedin, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { profile } from './data/profile'
import { portfolioProjects } from './data/projects'
import { skillGroups } from './data/skills'
import { experience } from './data/experience'
import { education } from './data/education'
import { certifications } from './data/certifications'
import { achievements } from './data/achievements'

const navItems = [['Home','home'],['About','about'],['Skills','skills'],['Projects','projects'],['UI/UX','design'],['Experience','experience'],['Education','education'],['Contact','contact']]

export default function App() {
  const [menuOpen,setMenuOpen] = useState(false)
  const [active,setActive] = useState('home')
  const [query,setQuery] = useState('')
  const [projectCategory,setProjectCategory] = useState('All categories')
  const [selectedProject,setSelectedProject] = useState<(typeof portfolioProjects)[number] | null>(null)
  const closeProjectButton=useRef<HTMLButtonElement>(null)
  const [copied,setCopied] = useState(false)
  const [theme,setTheme] = useState<'dark'|'light'>(()=>localStorage.getItem('portfolio-theme')==='light'?'light':'dark')
  useEffect(()=>{
    const observer = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id)}),{rootMargin:'-35% 0px -55% 0px'})
    document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section))
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('portfolio-theme',theme)},[theme])
  useEffect(()=>{if(!selectedProject)return;const previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';closeProjectButton.current?.focus();const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==='Escape')setSelectedProject(null)};window.addEventListener('keydown',closeOnEscape);return()=>{document.body.style.overflow=previousOverflow;window.removeEventListener('keydown',closeOnEscape)}},[selectedProject])
  const projectCategories=[...new Set(portfolioProjects.map(project=>project.category).filter((category):category is string=>Boolean(category)))]
  const projects = portfolioProjects.filter(project=>`${project.title} ${project.description} ${project.details??''} ${project.category??''} ${project.technologies.join(' ')} ${project.features?.join(' ')??''}`.toLowerCase().includes(query.toLowerCase())).filter(project=>projectCategory==='All categories'||project.category===projectCategory)
  const scrollTo=(id:string)=>{setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'})}
  const copyEmail=async()=>{await navigator.clipboard.writeText(profile.email);setCopied(true);window.setTimeout(()=>setCopied(false),1800)}
  const submit=(event:React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault()
    const form=event.currentTarget
    if(!form.reportValidity())return
    const data=new FormData(form)
    const subject=encodeURIComponent(String(data.get('subject')))
    const body=encodeURIComponent(`From: ${data.get('name')} (${data.get('email')})\n\n${data.get('message')}`)
    window.location.href=`mailto:${profile.email}?subject=${subject}&body=${body}`
  }
  return <>
    <header className="simple-nav">
      <a href="#home" className="brand" onClick={()=>scrollTo('home')}>Ravindi Perera<span>SOFTWARE ENGINEER</span></a>
      <button className="nav-toggle" aria-label={menuOpen?'Close navigation':'Open navigation'} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav-list is-open':'nav-list'} aria-label="Main navigation">{navItems.map(([label,id])=><button key={id} className={active===id?'current':''} onClick={()=>scrollTo(id)}>{label}</button>)}<button className="theme-toggle" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`} aria-pressed={theme==='light'}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}<span>{theme==='dark'?'Light mode':'Dark mode'}</span></button><a className="nav-download" href={profile.cv} download>Download CV <Download size={14}/></a></nav>
    </header>
    <main>
      <section className="simple-hero wrap" id="home">
        <div className="hero-text"><p className="eyebrow">SOFTWARE ENGINEER · COLOMBO, SRI LANKA</p><p className="open-label"><span/> Open to internship opportunities</p><p className="hello">Hello, I’m</p><h1>Ravindi Sandali<br/>Perera<span>.</span></h1><h2>Designing experiences.<br/>Engineering solutions.</h2><p className="intro">{profile.intro}</p><div className="hero-buttons"><button className="primary-button" onClick={()=>scrollTo('projects')}>See my projects <ArrowDown size={16}/></button><a className="secondary-button" href={profile.cv} download>Download my CV <Download size={15}/></a></div><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div></div>
        <figure className="profile-photo"><img src="/images/ravindi-profile.jpg" alt="Portrait of Ravindi Sandali Perera"/><figcaption>Ravindi Sandali Perera · Colombo</figcaption></figure>
      </section>
      <section className="content-section wrap" id="about"><SectionTitle number="01" title="About me"/><div className="two-column"><h2>Software, design<br/>and a curious mind.</h2><div><p>{profile.about}</p><a className="inline-link" href={profile.cv} download>Download my CV <Download size={14}/></a><a className="inline-link" href={profile.website} target="_blank" rel="noreferrer">View live portfolio <ArrowUpRight size={14}/></a></div></div><div className="focus-list"><span>Software development</span><span>UI/UX design</span><span>Artificial intelligence</span><span>Continuous learning</span></div></section>
      <section className="content-section wrap" id="skills"><SectionTitle number="02" title="Skills"/><p className="section-intro">A practical toolkit I’ve built through coursework, work experience and projects.</p><div className="skills-simple">{skillGroups.map(group=><article className="skill-simple" key={group.title}><h3>{group.title}</h3><p>{group.items.join(' · ')}</p></article>)}</div></section>
      <section className="content-section wrap" id="projects"><SectionTitle number="03" title="Projects"/><div className="project-intro-row"><p className="section-intro">A selection of projects, with a short explanation of what each one does.</p><div className="project-controls"><label className="project-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects" aria-label="Search projects"/></label><label className="project-filter"><span>Category</span><select value={projectCategory} onChange={e=>setProjectCategory(e.target.value)} aria-label="Filter projects by category"><option>All categories</option>{projectCategories.map(category=><option key={category}>{category}</option>)}</select></label></div></div><div className="simple-project-grid">{projects.map(project=>{const url=project.repo?`${profile.github}/${project.repo}`:undefined;return <article className="simple-project" key={project.slug}><ProjectPreview src={project.image} title={project.title} alt={project.imageAlt}/><div className="project-card-top"><span>{project.category??project.contribution}</span>{project.period&&<time>{project.period}</time>}</div><h3>{project.title}</h3><p>{project.description}</p>{project.technologies.length>0&&<div className="simple-tags">{project.technologies.map(item=><span key={item}>{item}</span>)}</div>}<div className="project-card-actions">{project.details&&<button type="button" className="project-details-button" onClick={()=>setSelectedProject(project)}>Project details <ArrowRight size={14}/></button>}{url&&<a href={url} target="_blank" rel="noreferrer">View project on GitHub <ArrowUpRight size={15}/></a>}</div></article>})}</div>{projects.length===0&&<p className="empty-projects">No projects match your search.</p>}<p className="edit-project-note">Add or remove projects in <code>src/data/projects.ts</code>. Add real screenshots to <code>public/images/projects</code>.</p></section>
      <section className="content-section wrap" id="design"><SectionTitle number="04" title="UI/UX design"/><div className="two-column design-simple"><h2>Designing experiences<br/>that feel clear.</h2><div><p>I’m interested in creating intuitive, accessible and visually engaging digital experiences. I’m also interested in UI/UX Design Internship opportunities.</p><div className="focus-list design-tags">{['User interface design','User experience design','Wireframing','Prototyping','Responsive design','Design systems','User-centered design','Web interfaces'].map(item=><span key={item}>{item}</span>)}</div></div></div><div className="design-placeholder"><span>UI/UX WORK</span><p>Space for interface designs, wireframes and prototypes</p><small>Add future design work under public/images/design and update src/data.</small></div></section>
      <section className="content-section wrap" id="experience"><SectionTitle number="05" title="Experience"/><div className="simple-timeline">{experience.map(item=><article key={item.company}><time>{item.date}</time><div><h3>{item.role}</h3><p className="timeline-company">{item.company} · {item.type}</p><ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul></div></article>)}</div></section>
      <section className="content-section wrap" id="education"><SectionTitle number="06" title="Education & certificates"/><div className="education-simple">{education.map(item=><article key={item.title}><time>{item.date}</time><div><h3>{item.title}</h3><p>{item.institution}{item.note?` · ${item.note}`:''}</p></div></article>)}</div><h3 className="subheading">Certifications</h3><div className="cert-list">{certifications.map(cert=><span key={cert}>{cert}</span>)}</div></section>
      <section className="content-section wrap" id="achievements"><SectionTitle number="07" title="Community & interests"/><div className="achievement-list">{achievements.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.type}</p></article>)}</div><p className="section-intro research-intro">Research interests: AI, machine learning, predictive analytics, computer vision, language models, software architecture and intelligent applications.</p></section>
      <section className="content-section wrap contact-section" id="contact"><SectionTitle number="08" title="Contact"/><div className="two-column"><div><h2>Let’s build something<br/>together.</h2><p>Interested in working together or discussing an opportunity? Send me a note.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={15}/></a><div className="social-links contact-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><button onClick={copyEmail}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?'Copied':'Copy email'}</button></div><a className="inline-link" href={profile.cv} download>Download my CV <Download size={14}/></a></div><form className="simple-contact-form" onSubmit={submit}><label>Name<input name="name" required minLength={2} autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Subject<input name="subject" required/></label><label>Message<textarea name="message" rows={4} required minLength={10}/></label><button className="primary-button" type="submit">Open email draft <ArrowRight size={15}/></button><small>This opens your email app with the message ready to send.</small></form></div></section>
    </main>
    {selectedProject&&<div className="project-modal-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)setSelectedProject(null)}}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="selected-project-title"><button ref={closeProjectButton} type="button" className="project-modal-close" aria-label="Close project details" onClick={()=>setSelectedProject(null)}><X size={19}/></button><span className="project-modal-category">{selectedProject.category}</span><h2 id="selected-project-title">{selectedProject.title}</h2><p className="project-modal-description">{selectedProject.details??selectedProject.description}</p>{selectedProject.features&&<div className="project-modal-features"><h3>Key features</h3><ul>{selectedProject.features.map(feature=><li key={feature}>{feature}</li>)}</ul></div>}<div className="project-modal-stack"><h3>Technology stack</h3><div className="simple-tags">{selectedProject.technologies.map(technology=><span key={technology}>{technology}</span>)}</div></div>{selectedProject.repo&&<a className="project-modal-link" href={`${profile.github}/${selectedProject.repo}`} target="_blank" rel="noreferrer">View project on GitHub <ArrowUpRight size={15}/></a>}</section></div>}
    <footer className="simple-footer wrap"><a href="#home" onClick={()=>scrollTo('home')}>Ravindi Sandali Perera</a><span>Colombo, Sri Lanka</span><span>© {new Date().getFullYear()}</span></footer>
  </>
}

function SectionTitle({number,title}:{number:string;title:string}){return <div className="section-title"><span>{number}</span><h2>{title}</h2></div>}
function ProjectPreview({src,title,alt}:{src?:string;title:string;alt?:string}){const [failed,setFailed]=useState(false);return <div className="project-preview">{src&&!failed?<img src={src} alt={alt??`${title} project preview`} loading="lazy" onError={()=>setFailed(true)}/>:<div className="project-preview-empty"><ImageIcon size={24}/><span>Project screenshot</span><small>Add an image in the project data</small></div>}</div>}



