import { profile, projects, skills } from "./data";

export function App() {
  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">포트폴리오</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="summary">{profile.summary}</p>
          <div className="actions">
            <a className="button" href="hanjang/">
              이력서 작성 페이지 써보기
            </a>
            <a className="button ghost" href="files/park-geonho-cv.pdf">
              이력서 PDF
            </a>
            <a className="button ghost" href="files/park-geonho-cover.pdf">
              자기소개서 PDF
            </a>
          </div>
        </div>
        <img className="photo" src="photo.png" alt={profile.name} />
      </header>

      <section>
        <h2>프로젝트</h2>
        <div className="projects">
          {projects.map((project) => (
            <article key={project.name} className="card">
              <div className="card-head">
                <h3>{project.name}</h3>
                <span>{project.period}</span>
              </div>
              <p className="problem">{project.problem}</p>
              <ul>
                {project.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="stack">{project.stack}</p>
              {project.links.length > 0 && (
                <div className="links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="split">
        <div>
          <h2>학력</h2>
          <p>동양미래대학교 건축과 졸업, 2021</p>
          <p>학점 3.2/4.5</p>
        </div>
        <div>
          <h2>기술</h2>
          <p>
            <strong>웹</strong> {skills.web.join(", ")}
          </p>
          <p>
            <strong>기타</strong> {skills.other.join(", ")}
          </p>
        </div>
      </section>

      <footer>
        <h2>연락</h2>
        <p>
          {profile.location} · <a href={`tel:${profile.phone}`}>{profile.phone}</a> ·{" "}
          <a href={`mailto:${profile.email}`}>{profile.email}</a> ·{" "}
          <a href={profile.github}>github.com/SonSucheol</a>
        </p>
      </footer>
    </div>
  );
}
