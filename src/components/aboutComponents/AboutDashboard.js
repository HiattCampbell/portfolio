import { Component } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/About.css';

export default class AboutDashboard extends Component {
  render() {
    return (
      <div className="about">
        <div className="aboutContainer">
          <div className="aboutTextContainer">
            <h1 className="aboutTitle">About</h1>
            <p>
              I’m a multidisciplinary professional based in Seattle with a background in web development, digital marketing, and analytics. I’m interested in how creative design, technical development, and data can work together to build more thoughtful digital experiences.
            </p>
            <p style={{ marginTop: '1em' }}>
              My experience includes developing and maintaining marketing websites, building React applications, supporting A/B testing, and using analytics to inform decisions. I hold a degree in applied computer science and enjoy bringing a technical perspective to creative projects.
            </p>
            <p style={{ marginTop: '1em' }}>
              Outside of work, I’m a fiber artist who loves sewing, knitting, and working with physical materials. That hands-on approach to making also influences how I think about design and development.
            </p>
          </div>
        </div>
        <button className="connectButton">
          <Link className="connectLink" href="" to="/contact">
            <p className="connectLink">Connect</p>
          </Link>
        </button>
      </div>
    );
  }
}
