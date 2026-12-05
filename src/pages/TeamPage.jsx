import { TEAM_MEMBERS } from '../data/siteData';
import Footer from '../components/Footer';

export default function TeamPage() {
  return (
    <main className="transition-fade theme-dark" style={{ minHeight: '100vh' }}>
      <div className="container-pb subpage-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <h1 className="page-title-xl forced-condensed">The Mentals</h1>

          <div className="mentals-grid">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="mental-wrapper">
                <div className="mental-portrait-box">
                  <img src={member.photo} alt={member.name} loading="lazy" />
                  <img
                    src={member.gif}
                    alt={`${member.name} animated`}
                    className="gif-image"
                    loading="lazy"
                  />
                  <div
                    className="mental-description"
                    style={{ backgroundColor: member.accent }}
                  >
                    <p>{member.bio}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                  <h2 className="font-georgia text-display-m forced-condensed">
                    {member.name}
                  </h2>
                  <div className="text-display-xs forced-condensed">
                    <p>{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
