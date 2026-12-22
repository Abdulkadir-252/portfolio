import { moreProjects, profile, projects, skills } from './content.js'
import ThemeButton from './ThemeButton.jsx'
import WorkingHours from './WorkingHours.jsx'

const contacts = [
  { label: 'Message me on LinkedIn', href: profile.linkedin },
  { label: 'Send an email', href: profile.email && `mailto:${profile.email}` },
  { label: 'See my code on GitHub', href: profile.github },
].filter((contact) => contact.href)

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to my work</a>
      <header className="hero">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#hours">Working hours</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <ThemeButton />
        </nav>
        <h1><span>I’m {profile.firstName}.</span> I build web apps with JavaScript and React.</h1>
        <p>
          I study Software Engineering at OSTİM Technical University in Ankara, and I’m looking for internships,
          junior roles and freelance projects.
        </p>
        <p className="hero-links">
          <a href="#work">See my work</a>
          <a href={profile.linkedin}>Message me on LinkedIn</a>
        </p>
      </header>

      <main>
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Work</h2>
          {projects.map((project) => <Project key={project.id} {...project} />)}
          <h3 className="more-title">More on my GitHub</h3>
          <ul className="more">
            {moreProjects.map(({ name, summary, tools, demo, code }) => (
              <li key={name}>
                <h4>{name}</h4>
                <div>
                  <p>{summary}</p>
                  <p className="tools">{tools}</p>
                </div>
                <p className="project-links">
                  <a href={demo} aria-label={`Open ${name}`}>Open</a>
                  <a href={code} aria-label={`View the code for ${name}`}>Code</a>
                </p>
              </li>
            ))}
          </ul>
          <p className="more-note">Some of these sleep when nobody is using them, so the first visit can take about a minute.</p>
        </section>

        <WorkingHours />

        <section id="about" className="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <div>
            <p>
              I started my degree in 2022. It covers programming, object-oriented design, data structures and
              algorithms, databases, and the software development life cycle.
            </p>
            <p>
              Day to day I use JavaScript, React, HTML, CSS and Git. I also work with AI coding agents, and I review
              and test the result.
            </p>
            <dl className="skills">
              {skills.map(({ group, items }) => <div key={group}><dt>{group}</dt><dd>{items}</dd></div>)}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>Have a role or a project in mind?</h2>
        <ul>
          {contacts.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
        </ul>
        <p>{profile.fullName}, Ankara, Türkiye</p>
      </footer>
    </>
  )
}

function Project({ name, summary, points, tools, image, alt, demo, code }) {
  return (
    <article className="project">
      <img src={image} alt={alt} width="1243" height="884" loading="lazy" />
      <div className="project-text">
        <h3>{name}</h3>
        <p className="project-summary">{summary}</p>
        <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
        <p className="tools">Built with {tools}</p>
        {(demo || code) && (
          <p className="project-links">
            {demo && <a href={demo}>Open {name}</a>}
            {code && <a href={code} aria-label={`View the code for ${name}`}>View the code</a>}
          </p>
        )}
      </div>
    </article>
  )
}
