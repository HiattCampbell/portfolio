import { Link } from 'react-router-dom';
import photoStrip from '../../images/home-photo-strip.png';
import '../../styles/Home.css';

export default function HomeDashboard() {
  return (
    <div className="homeContainer">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-copy">
          <h1 id="home-title" aria-label="Hiatt Campbell">
            <span className="name-line"><span className="name-initial">H</span>iatt</span>
            <span className="name-line"><span className="name-initial">C</span>ampbell</span>
          </h1>
          <p className="intro-paragraph">
            I’m a multidisciplinary developer based in Seattle, working across
            software, marketing, data, and fiber arts.
          </p>
          <Link className="home-work-link" to="/portfolio">Select work <span aria-hidden="true">↗</span></Link>
        </div>
        <img
          className="home-photo-strip"
          src={photoStrip}
          alt="Hiatt smiling in two portraits"
        />
      </section>
    </div>
  );
}
