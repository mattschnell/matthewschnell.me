/* eslint-disable react/jsx-indent */
import React from 'react';
// import ReactDOM from 'react-dom';
import {
  BrowserRouter as Router, Route, NavLink, Switch,
} from 'react-router-dom';
import Portfolio from './portfolio';
// import Controls from './controls';
// import About from './about';

const Welcome = (props) => {
  return (
    <div className="holder">
      <div className="outer-border decor">
        <div className="intro">
          <p>
            Hi! My name is Matt Schnell.
          </p>
          <p>
            I am  a first-year MBA Student at Northwestern's Kellogg School of Management studying Finance and Economics.  
            On campus, I support Northwestern's Athletic Department, using analytics to help their teams win more, particularly as NIL continues to transform collegiate sports. 
            Through the school's Analytical Consulting Lab, I also work with a WNBA team by leveraging spending and ticketing data to help the team better understand fan behavior.
            I am a First-Year Director of Careers for the Sports Business Club, First-Year Director of Logistics for Kellogg Ski and Snowboard Club, and leading goalscoreer for Kellogg FC.
          </p>
          <p>
            Prior to Kellogg, I spent four years as a strategy consultant at Oliver Wyman, helping clients across a variety of industries position themselves for future growth. I also supported the firm's Sports and Entertainment practice, developing strategic plans and supporting operations for North American professional sports leagues and organizations.
            I am particularly fascinated by using data to answer strategic questions, especially in sports.
          </p>
          <p>
            My proficiencies include SQL, R, and Python. I am familiar with Javascript, Java, and Stata.
          </p>
          <p>
            I graduated from Dartmouth College with degrees in Quantitative Social Science and Computer Science. 
            My Senior Thesis, "Facial Biases in the Evaluation of Baseball Pitchers," received High Honors.  
          </p>
          <p>
            Outside of school, I enjoy spending my time cycling, running, playing soccer, and skiing. I volunteer for Achilles International, guiding runners with disabilities.
          </p>
        </div>
      </div>
      <div className="inner-border decor" />
      <div className="icons">
        <a href="https://www.linkedin.com/in/matt-schnell/" target="_blank" style={{ textDecoration: 'none' }} rel="noreferrer"> <i className="fab fa-linkedin" /></a>
        <a style={{ textDecoration: 'none' }} href="mailto: mattrschnell@gmail.com"> <i className="fas fa-envelope-square" /></a>
        <a href="https://github.com/mattschnell" target="_blank" style={{ textDecoration: 'none', color: 'black' }} rel="noreferrer"> <i className="fab fa-github" /></a>
      </div>
    </div>
  );
};

const FallBack = (props) => {
  return <div>URL Not Found</div>;
};

const Nav = (props) => {
  return (
    <nav>
      <ul className="nav-bar">
        <li><NavLink to="/portfolio" exact className="NavLink" id="portfolio" style={{ textDecoration: 'none', color: 'white' }}>analytics portfolio</NavLink></li>
        <li><NavLink to="/"
          exact
          className="NavLink"
          style={{
            textDecoration: 'none', color: '#4B0082', fontSize: 30, fontWeight: 'bold',
          }}
        >Matt Schnell
            </NavLink>
        </li>
        <div className="contact-me">
          <li><a style={{ textDecoration: 'none', color: 'white' }} target="_blank" href="./src/img/resume.pdf">resume</a></li>
          <li><a style={{ textDecoration: 'none', color: 'white' }} href="mailto: mattrschnell@gmail.com">email me</a></li>
        </div>

        {/* <li><NavLink to="/test/id1" className="NavLink" style={{ textDecoration: 'none', color: 'black' }}>test id1</NavLink></li>
        <li><NavLink to="/test/id2" className="NavLink" style={{ textDecoration: 'none', color: 'black' }}>test id2</NavLink></li>
        <li><NavLink to="/blog" className="NavLink" style={{ textDecoration: 'none', color: 'black' }}>My Newsletter!</NavLink></li> */}
      </ul>
    </nav>
  );
};

const App = (props) => {
  return (
    <Router>
      <div>
        <Nav />
        <Switch>
          <Route exact path="/" component={Welcome} />
          <Route path="/portfolio" component={Portfolio} />
          <Route component={FallBack} />
        </Switch>

      </div>
      {/* <Counter />
      <Controls /> */}
    </Router>

  );
};

export default App;
