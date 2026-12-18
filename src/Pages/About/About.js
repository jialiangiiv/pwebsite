import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import personPic from '../../Assets/person.jpg'
import CV from '../../Assets/Pdf/CV.pdf'
import './About.css'

function About() {
  return (
    <>
      <Container className="home-content">
        <Row>
          {/* Picture */}
          <Col md={4} style={{ textAlign: 'left', padding: '0 2rem' }}>
            <img src={personPic} alt="home pic" className="avatar-image" />
            <p>Email: jy843[at]gwmail[dot]gwu[dot]edu</p>
          </Col>

          {/* Content */}
          <Col md={8} style={{ padding: '0 2rem' }}>
            <h1 className="heading">Jialiang Yan</h1>
            <h1 className="content">
              <p>
                Hi!{' '}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋
                </span>{' '}
                I am a second-year Ph.D. student in Computer Science at George
                Washington University, advised by{' '}
                <a
                  href="https://adamaviv.com/"
                  className="highlight"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dr. Adam J. Aviv
                </a>
                . Before that, I earned my bachelor's degree in Computing
                Science at the University of Alberta, where I was advised by{' '}
                <a
                  href="https://bkacsmar.github.io//"
                  className="highlight"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dr. Bailey Kacsmar
                </a>{' '}
                and{' '}
                <a
                  href="https://www.cdemmansepp.com/"
                  className="highlight"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dr. Carrie Demmans Epp
                </a>
                .
              </p>
              <p>
                My research focuses on{' '}
                <span className="pix-underline">
                  user privacy and online safety
                </span>
                . I am particularly interested in how specific user groups, such
                as creators building AI personas, use and are affected by the{' '}
                <span className="pix-underline">socio-technical systems</span>.
                I combine security & privacy analysis with qualitative &
                quantitative user research to explore both how systems behave
                and how people experience them. I aim to turn these findings
                into evidence that informs{' '}
                <span className="pix-underline">policy makers</span> and the
                design of technologies that give users meaningful control.
              </p>
              <p>
                I use she/her pronouns. I appreciate the multiplicity,
                complexity, and ambiguity of the world around us. That's why I
                love gender studies and art history. You can find me reading a
                Judith Butler book I may never finish, or sitting in a museum in
                DC{' '}
                <span className="wave" role="img" aria-labelledby="wave">
                  🌸
                </span>
                .
              </p>
              {/* Buttons */}
              <a
                href={CV}
                className="highlight"
                target="_blank"
                rel="noopener noreferrer"
              >
                curriculum vitae
              </a>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <Link to="/failure" className="highlight">
                failure resume
              </Link>
            </h1>
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default About
