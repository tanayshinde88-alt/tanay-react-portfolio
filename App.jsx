import { useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'

const projects = [
  {
    number: '01',
    title: 'Retail Sales Insights Dashboard',
    type: 'Excel · Data Analytics',
    description: 'A practice dashboard concept for exploring sales, orders, product categories, monthly trends, and regional performance.',
    tags: ['PivotTables', 'PivotCharts', 'Slicers', 'KPIs'],
    status: 'Practice project',
  },
  {
    number: '02',
    title: 'Customer Segmentation Explorer',
    type: 'Python · Machine Learning',
    description: 'A demo project concept that groups customers using purchasing behaviour and visualizes the segments for business decisions.',
    tags: ['Python', 'Pandas', 'K-Means', 'Matplotlib'],
    status: 'Concept / demo',
  },
  {
    number: '03',
    title: 'House Price Prediction',
    type: 'Python · Machine Learning',
    description: 'A learning project that uses property features to estimate house prices and introduces regression model evaluation.',
    tags: ['Python', 'Pandas', 'Linear Regression', 'MAE'],
    status: 'Learning project',
  },
  {
    number: '04',
    title: 'E-commerce SQL Analysis',
    type: 'MySQL · Data Analysis',
    description: 'A sample business case for analysing customer orders, revenue, product performance, and order status using SQL.',
    tags: ['MySQL', 'JOIN', 'CTE', 'Window Functions'],
    status: 'Concept / demo',
  },
  {
    number: '05',
    title: 'Power BI Superstore Report',
    type: 'Power BI · Business Intelligence',
    description: 'A dashboard concept showing sales and profit trends with filters for region, category, and order date.',
    tags: ['Power Query', 'DAX', 'KPIs', 'Visuals'],
    status: 'Concept / demo',
  },
  {
    number: '06',
    title: 'Food Calorie Estimator',
    type: 'Python · Computer Vision',
    description: 'An illustrative application concept for identifying food items from images and presenting an estimated calorie range.',
    tags: ['Python', 'Computer Vision', 'Image Processing'],
    status: 'Concept / demo',
  },
]

const skills = [
  ['Data & Querying', 'SQL', 'MySQL', 'Excel'],
  ['Analytics & BI', 'Power BI', 'PivotTables', 'Data Cleaning'],
  ['Programming', 'Python', 'Java', 'JavaScript'],
  ['Web Development', 'ReactJS', 'HTML', 'CSS'],
]

function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const links = [['/', 'Home'], ['/about', 'About'], ['/skills', 'Skills'], ['/projects', 'Projects'], ['/contact', 'Contact']]
  return (
    <header className="header">
      <div className="nav-wrap">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>TS<span>.</span></NavLink>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? '✕' : '☰'}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
          ))}
          <a className="nav-cta" href="mailto:tanay.shinde@example.com">Let's talk ↗</a>
        </nav>
      </div>
      {location.pathname !== '/' && <div className="route-line" />}
    </header>
  )
}

function Home() {
  return (
    <main>
      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hello">Hello, I'm</p>
          <h1>Tanay <span>Shinde.</span></h1>
          <h2>Aspiring Data Analyst <i>&</i> Developer</h2>
          <p className="hero-text">I enjoy turning raw data into useful insights and building clean, practical digital experiences. I’m growing my skills in data analytics, programming, and web development.</p>
          <div className="hero-actions">
            <NavLink className="button primary" to="/projects">Explore my work <span>↗</span></NavLink>
            <NavLink className="button secondary" to="/contact">Get in touch</NavLink>
          </div>
          <div className="quick-facts">
            <div><strong>SQL</strong><small>Querying</small></div>
            <div><strong>Excel</strong><small>Analysis</small></div>
            <div><strong>Python</strong><small>Programming</small></div>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="profile-card">
            <div className="avatar">TS<span>✦</span></div>
            <div className="profile-caption">CURIOUS MIND<br/><b>BUILDING & LEARNING</b></div>
            <div className="mini-code"><span>01</span> SELECT skills<br/><span>02</span> FROM curiosity<br/><span>03</span> WHERE growth = true;</div>
          </div>
          <div className="float-chip chip-top">⌘ Problem solving</div>
          <div className="float-chip chip-bottom">✳ Always learning</div>
        </div>
      </section>
      <section className="ticker"><div>DATA ANALYTICS <b>✳</b> PROBLEM SOLVING <b>✳</b> DEVELOPMENT <b>✳</b> CONTINUOUS LEARNING <b>✳</b> DATA ANALYTICS <b>✳</b></div></section>
      <section className="container intro-strip">
        <div><p className="section-kicker">A LITTLE ABOUT ME</p><h3>Curiosity turns<br/>into capability.</h3></div>
        <p>I’m a Computer Science graduate interested in using technology to solve real-world problems. I like learning step by step, practising with projects, and improving through feedback.</p>
        <NavLink to="/about" className="text-link">More about me ↗</NavLink>
      </section>
    </main>
  )
}

function PageHeading({ kicker, title, text }) {
  return <div className="page-heading"><p className="section-kicker">{kicker}</p><h1>{title}</h1><p>{text}</p></div>
}

function About() {
  return <main className="container page">
    <PageHeading kicker="GET TO KNOW ME" title={<>A little more <span>about me.</span></>} text="My background, what motivates me, and the direction I’m working towards." />
    <div className="about-grid">
      <div className="about-panel"><div className="about-monogram">TS<span>.</span></div><p className="section-kicker">THE PERSON BEHIND THE SCREEN</p><h2>Learning by doing.</h2></div>
      <div className="about-content">
        <h2>Hi, I'm Tanay.</h2>
        <p>I have completed my B.Sc. in Computer Science from the University of Mumbai. I’m interested in data analytics and software development, and I’m currently strengthening my practical skills through assignments, projects, and hands-on learning.</p>
        <p>I enjoy working with SQL, Excel, Python, and Power BI. I’m also exploring modern web development with ReactJS.</p>
        <div className="detail-list"><div><span>Education</span><b>B.Sc. Computer Science</b></div><div><span>University</span><b>University of Mumbai</b></div><div><span>Focus</span><b>Data Analytics & Development</b></div><div><span>Approach</span><b>Quick learner · Team player</b></div></div>
      </div>
    </div>
  </main>
}

function Skills() {
  return <main className="container page">
    <PageHeading kicker="WHAT I WORK WITH" title={<>Skills & <span>tools.</span></>} text="A growing toolkit for exploring data, solving problems, and creating useful applications." />
    <div className="skills-grid">{skills.map(([title, ...items], i) => <article className="skill-card" key={title}><div className="skill-number">0{i + 1}</div><h2>{title}</h2><div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
    <p className="note">I’m continuously improving these skills through coursework and hands-on practice.</p>
  </main>
}

function Projects() {
  return <main className="container page">
    <PageHeading kicker="SELECTED WORK & PRACTICE" title={<>Projects in <span>progress.</span></>} text="A collection of learning work and sample project concepts across analytics, programming, and business intelligence." />
    <div className="project-grid">{projects.map((project, i) => <article className="project-card" key={project.number}>
      <div className="project-top"><span className="project-number">{project.number} / 06</span><span className="project-icon">{['▦','◉','⌂','⌘','▥','✳'][i]}</span></div>
      <p className="project-type">{project.type}</p><h2>{project.title}</h2><p className="project-description">{project.description}</p>
      <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
      <div className="project-bottom"><span>{project.status}</span><span>↗</span></div>
    </article>)}</div>
    <div className="disclaimer">Portfolio honesty note: Items marked “Concept / demo” are illustrative practice concepts, not claims of client work or completed production projects. Update this section with your verified work before presenting it as completed.</div>
  </main>
}

function Contact() {
  return <main className="container page contact-page">
    <PageHeading kicker="LET'S CONNECT" title={<>Have a good idea? <span>Let's talk.</span></>} text="I’m open to learning opportunities, internships, entry-level roles, and meaningful collaborations." />
    <div className="contact-card"><div><p className="section-kicker">START A CONVERSATION</p><h2>Let's make something<br/>useful together.</h2><p>Feel free to reach out for opportunities or to discuss technology, analytics, and projects.</p></div><div className="contact-links"><a href="mailto:tanay.shinde@example.com"><span>Email</span><b>tanay.shinde@example.com ↗</b></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><span>LinkedIn</span><b>Update with your profile ↗</b></a><a href="https://github.com/" target="_blank" rel="noreferrer"><span>GitHub</span><b>Update with your profile ↗</b></a></div></div>
    <p className="note">Replace the sample email and profile links with your real contact details before publishing.</p>
  </main>
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} Tanay Shinde</span><span>Designed & built with ReactJS <b>✳</b></span><a href="#top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Back to top ↑</a></div></footer>
}

export default function App() {
  return <div id="top"><Header /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/skills" element={<Skills />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<main className="container page"><PageHeading kicker="404" title={<>Page not <span>found.</span></>} text="The page you're looking for doesn't exist." /><NavLink className="button primary" to="/">Return home</NavLink></main>} />
  </Routes><Footer /></div>
}
