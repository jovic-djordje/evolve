import { aboutImages } from "../data/projects";
import "./about.style.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-holder">
        <div className="about-reel">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="reel-video"
            src="/videos/evolve.mp4"
            poster="/images/video-hero-poster.jpg"
          ></video>
        </div>

        <div className="intro">
          <h1 className="about-title">Who we are </h1>
          <p className="about-text">
            Born as a production house with a singular focus to create visuals
            that resonate on an international stage, we built our foundation on
            craft, precision, and uncompromising quality. Every project,
            regardless of scale, is treated as a canvas for storytelling:
            meticulously constructed, deeply considered, and executed with the
            artistry our clients have come to expect.
          </p>
        </div>

        <img
          src="/images/about-img.webp"
          alt="Behind-the-scenes film shoot inside a laundromat with cinema cameras, boom lighting, and production crew"
          className="about-page-img"
        />

        <div className="approach">
          <span>OUR APPROACH</span>
          <div className="approach-text">
            <p>
              As the industry evolved, so did we. What began as a production
              powerhouse has grown into a 360° creative agency, expanding beyond
              visuals to encompass strategy, content, and distribution. This
              evolution gives our partners more than execution; it delivers an
              integrated, omnichannel solution that ensures creative vision and
              brand strategy work seamlessly together.
            </p>
            <p>
              We are not just specialists, but architects of culture, a
              collective of creatives, strategists, and producers united by the
              belief that innovation and beauty belong together. For us, the
              future of brand storytelling is not limited to one medium, but
              omnichannel, immersive, and without boundaries.
            </p>
          </div>
        </div>

        <div className="service">
          <span>CAPABILITIES</span>
          <ul className="service-list">
            <li>Creative Direction</li>
            <li>Commercial & Music Video</li>
            <li>Fashion & Editorial Stills</li>
            <li>Brand Strategy & Distribution</li>
            <li>Studio & Gear Hire</li>
            <li>Pop-Ups & Cultural Events</li>
          </ul>
        </div>

        <div className="team">
          <span>Team</span>
          <div className="team-img-holder">
            {aboutImages.map((team) => (
              <div className="team-img">
                <img src={team.src} alt={team.alt} />
                <div className="team-info">
                  <p className="team-name">{team.name}</p>
                  <span>{team.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="clients">
          <span>SELECTED CLIENTS</span>
          <div className="clients-list-holder">
            <ul className="clients-list">
              <li>G-Star RAW</li>
              <li>Fila</li>
              <li>Diadora</li>
              <li>Cotton On</li>
              <li>Factorie</li>
              <li>Mr Price</li>
              <li>Carducci</li>
              <li>Rossimoda</li>
              <li>FUBU</li>
              <li>Bogart Man</li>
              <li>NAKT</li>
              <li>Artclub and Friends</li>
              <li>Amanda Laird Cherry</li>
              <li>Tethread</li>
              <li>Vossy & Vittori</li>
            </ul>
            <ul className="clients-list">
              <li>L'Oréal Paris</li>
              <li>NOI Collective</li>
              <li>Warner Music Group</li>
              <li>Mixmag</li>
              <li>Nalu</li>
              <li>A&K Arts</li>
              <li>Home of Glory</li>
              <li>Mercedes-Benz</li>
              <li>Volkswagen</li>
              <li>United Aviation Group</li>
              <li>Savanna</li>
              <li>Power Play</li>
              <li>Striped Horse</li>
              <li>Glenryck</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
