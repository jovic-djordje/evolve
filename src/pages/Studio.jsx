import { Link } from "react-router-dom";
import { studioImages } from "../data/projects";
import "./studio.style.css";

const Studio = () => {
  return (
    <section className="studio-page about">
      <div className="studio-holder about-holder">
        <div className="intro">
          <h1 className="studio-title about-title">About Studio</h1>
          <p className="about-text">
            Evolve Studio is a creative hub built to inspire and enable. Home to
            our in-house team, the space is purpose-designed to support video
            productions, photographic stills, and everything in between. Whether
            you’re an independent creator or a full-scale crew, Evolve Studio
            offers a versatile environment where ideas can take shape.
          </p>
        </div>

        <div className="about-studio-text-holder">
          <div className="about-studio-text">
            <div className="studio-info">
              <p>
                Our open-plan layout is designed to evolve with your vision.
                From refined, professional shoots against seamless backdrops to
                immersive, customised set builds, the studio is your canvas -
                you bring the concept, we provide the space to make it real.
              </p>
              <p>
                At Evolve Studio, creativity always comes first. More than just
                a studio, it’s a space that adapts, supports, and evolves with
                every project - professional, functional, and made to inspire.
              </p>
            </div>

            <Link
              to="https://maps.app.goo.gl/PhauEfVXxLznecHT7"
              target="_blank"
              className="studio-address"
            >
              Fareham St, Woodstock, Cape Town, 7915
            </Link>

            <a
              href="mailto:studio@evolvekeepchanging.com"
              className="studio-mail"
              target="_blank"
            >
              studio@evolvekeepchanging.com
            </a>

            <Link
              to="https://www.instagram.com/evolvestudi0/"
              className="studio-insta"
              target="_blank"
            >
              @evolvestudi0
            </Link>
          </div>

          <div className="studio-offer">
            <span>WHAT WE OFFER</span>
            <ul>
              <li>170 Sqm Open-Plan Studio</li>
              <li>Custom Set Builds</li>
              <li>Professional Backdrops</li>
              <li>Camera & Gear Rental</li>
              <li>Full Kitchen</li>
              <li>Open Workspace</li>
            </ul>
          </div>

          <div className="studio-production">
            <span>PRODUCTIONS</span>
            <ul>
              <li>Commercial Video</li>
              <li>Music Videos</li>
              <li>Fashion Editorials</li>
              <li>Brand Campaigns</li>
              <li>Stills & Lookbooks</li>
              <li>Pop-Ups & Exhibitions</li>
            </ul>
          </div>
        </div>

        <div className="studio-marquee">
          <div className="studio-img-holder">
            {[...studioImages, ...studioImages].map((img, index) => {
              const isDuplicate = index >= studioImages.length;
              return (
                <img
                  src={img.src}
                  alt={isDuplicate ? "" : img.alt}
                  aria-hidden={isDuplicate}
                  key={`${img.id}-${index}`}
                  className="studio-img"
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Studio;
