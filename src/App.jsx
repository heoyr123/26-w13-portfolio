import { profile, projects } from './data/projects.js'

function GithubIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.59 7.19 9.98.53.1.72-.23.72-.51 0-.25-.01-.92-.01-1.81-2.92.63-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.07 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.27-4.79-1.17-4.79-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.05 10.05 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.51.1 2.78.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.71.97.71 1.95 0 1.41-.01 2.54-.01 2.89 0 .28.19.61.73.51A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function App() {
  const weeks = projects.map((item) => item.week).filter((w) => typeof w === 'number')
  const weekRangeLabel =
    weeks.length > 0 ? `${Math.min(...weeks)}~${Math.max(...weeks)}주차` : ''
  const profileInitial = profile.name ? profile.name.trim().charAt(0) : 'P'

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        본문으로 바로가기
      </a>

      <header className="profile-header">
        <div className="container profile-card">
          <div className="profile-identity">
            <div className="profile-avatar" aria-hidden="true">
              {profileInitial}
            </div>
            <div className="profile-copy">
              <p className="profile-eyebrow">Web Content Portfolio</p>
              <h1 className="profile-name">{profile.name || '이름을 입력하세요'}</h1>
              <p className="profile-intro">
                {profile.intro || '한 줄 소개를 입력하세요.'}
              </p>
            </div>
          </div>

          <div className="profile-actions">
            <div className="profile-stats" aria-label="포트폴리오 요약">
              <span className="stat-chip">총 {projects.length}개 결과물</span>
              {weekRangeLabel && <span className="stat-chip">{weekRangeLabel}</span>}
            </div>

            {profile.github ? (
              <a
                className="profile-github-link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon />
                <span>GitHub 프로필</span>
                <span className="visually-hidden">
                  — {profile.name} (새 탭에서 열림)
                </span>
              </a>
            ) : (
              <span className="status-pending">GitHub 준비 중</span>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="container main-content">
        <section aria-labelledby="gallery-heading" className="gallery-section">
          <div className="section-heading-row">
            <div>
              <h2 id="gallery-heading" className="section-title">
                웹 결과물 갤러리
              </h2>
              <p className="section-subtitle">
                직접 기획하고 구현해 배포한 주차별 프로젝트 모음입니다.
              </p>
            </div>
            <p className="project-count" aria-live="polite">
              전체 <strong>{projects.length}</strong>개
            </p>
          </div>

          <ul className="project-grid" role="list">
            {projects.map((project, index) => {
              const hasLiveUrl = Boolean(project.url && project.url.trim())
              const hasCodeUrl = Boolean(project.code && project.code.trim())
              const hasImage = Boolean(project.image && project.image.trim())
              const isAboveFold = index < 3

              return (
                <li key={project.repo || `${project.week}-${project.title}`} className="project-item">
                  <article className="project-card">
                    {hasImage ? (
                      <img
                        className="card-media"
                        src={`./screenshots/${project.image}`}
                        alt={`${project.week}주차 ${project.title} 실행 화면 스크린샷`}
                        width="1600"
                        height="1000"
                        fetchPriority={index === 0 ? 'high' : undefined}
                        loading={isAboveFold ? undefined : 'lazy'}
                        decoding={isAboveFold ? 'sync' : 'async'}
                      />
                    ) : (
                      <div className="card-media card-media--empty" aria-hidden="true">
                        <span>스크린샷 준비 중</span>
                      </div>
                    )}

                    <header className="card-header">
                      <div className="card-meta-row">
                        <span className="week-badge">{project.week}주차</span>
                      </div>
                      <h3 className="card-title">{project.title}</h3>
                      {Array.isArray(project.tools) && project.tools.length > 0 && (
                        <ul className="tool-list" role="list" aria-label="사용 도구">
                          {project.tools.map((tool) => (
                            <li key={tool} className="tool-tag">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      )}
                    </header>

                    <div className="card-body">
                      <p className="card-summary">{project.summary}</p>
                      <dl className="card-learned">
                        <dt className="learned-label">배운 점</dt>
                        <dd className="learned-text">{project.learned}</dd>
                      </dl>
                    </div>

                    <footer className="card-actions">
                      {hasLiveUrl ? (
                        <a
                          className="card-link card-link--primary"
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLinkIcon />
                          <span>배포 사이트</span>
                          <span className="visually-hidden">
                            — {project.title} (새 탭에서 열림)
                          </span>
                        </a>
                      ) : (
                        <span className="status-pending">
                          <ClockIcon />
                          <span>준비 중</span>
                        </span>
                      )}

                      {hasCodeUrl ? (
                        <a
                          className="card-link card-link--secondary"
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GithubIcon />
                          <span>GitHub 저장소</span>
                          <span className="visually-hidden">
                            — {project.title} (새 탭에서 열림)
                          </span>
                        </a>
                      ) : (
                        <span className="status-pending">
                          <ClockIcon />
                          <span>저장소 준비 중</span>
                        </span>
                      )}
                    </footer>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>{profile.name ? `${profile.name} · 웹콘텐츠 포트폴리오` : '웹콘텐츠 포트폴리오'}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
