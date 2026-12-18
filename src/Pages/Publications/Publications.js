import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import marginalia from '../../Assets/marginalia.png'
import aiCharacter from '../../Assets/AI character.png'
import aiCharacterPdf from '../../Assets/Pdf/AI character.pdf'
import creePredictive from '../../Assets/CreePredictive.png'
import flight from '../../Assets/Flight.png'
import privacyLabel from '../../Assets/Privacy label.png'
import './Publications.css'

// TODO: for each pub, drop an image in src/Assets/Pubs/, import it, and set `img`.
// TODO: replace href '#' with real links (add/remove link labels as needed).
const pubs = [
  {
    img: aiCharacter,
    venue: 'CHI 2027',
    title:
      "Creating with Limited Control: AI Character Creators' Perspectives on Safety, Security, and Platform Governance",
    authors: ['Jialiang Yan', 'Shiza Ali', 'Esther Tan', 'Adam J. Aviv'],
    note: 'To appear in CHI Conference on Human Factors in Computing Systems (CHI 2027)',
    links: [{ label: 'Paper PDF', href: aiCharacterPdf }],
  },
  {
    img: privacyLabel,
    venue: 'PoPETs 2026',
    title:
      "\"Because I didn't touch these and even don't know why I should to change these\": Why App Developers Do (Not) Update Apple's Privacy Labels",
    authors: [
      'Arwa Alsahdi',
      'Jialiang Yan',
      'Monica Kodwani',
      'Matthias Fassl',
      'Chris Kanich',
      'Adam J. Aviv',
    ],
    note: 'Proceedings on Privacy Enhancing Technologies (PoPETs 2026)',
    links: [
      {
        label: 'Paper PDF',
        href: 'https://petsymposium.org/popets/2026/popets-2026-0151.pdf',
      },
    ],
  },
  {
    img: creePredictive,
    venue: 'AIED 2026',
    title: 'Supporting the Text Entry of Nêhiyawêwin for Lifelong Learners',
    authors: [
      'Daniela Teodorescu',
      'Guher Gorgun',
      'Delaney Lothian',
      'Jialiang Yan',
      'Josie Matalski',
      'Yalmaz Abdullah',
      'Hongwei Wang',
      'Minghao Cai',
      'Carrie Demmans Epp',
    ],
    note: 'International Conference on Artificial Intelligence in Education (AIED 2026)',
    links: [
      {
        label: 'Springer',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-29773-0_13',
      },
    ],
  },
  {
    img: flight,
    venue: 'UMAP 2025',
    title: 'Pilot Trainees Benefit from Modelling and Adaptive Feedback',
    authors: [
      'Yalmaz Ali Abdullah',
      'Michael Guevarra',
      'Minghao Cai',
      'Jialiang Yan',
      'Matthew E. Taylor',
      'Carrie Demmans Epp',
    ],
    note: '33rd ACM Conference on User Modeling, Adaptation and Personalization (UMAP 2025)',
    links: [
      {
        label: 'Paper PDF',
        href: 'https://dl.acm.org/doi/epdf/10.1145/3699682.3728337',
      },
    ],
  },
]

// TODO: confirm software year.
const software = [
  {
    img: marginalia,
    venue: 'Software (2026)',
    title: 'Marginalia',
    authors: ['Jialiang Yan'],
    note: 'An app for codebook thematic analysis.',
    links: [
      { label: 'Website', href: 'https://jialiangiiv.github.io/Marginalia/' },
      { label: 'GitHub', href: 'https://github.com/jialiangiiv/RTA-app' },
    ],
  },
]

function PubRow({ p }) {
  return (
    <Row className="pub-item">
      <Col md={5}>
        {p.img ? (
          <a
            href={p.links[0]?.href}
            className="pub-img-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={p.img} alt={p.title} className="pub-img" />
          </a>
        ) : (
          <div className="pub-img pub-placeholder">
            TODO: add image
            <br />
            (src/Assets/Pubs)
          </div>
        )}
      </Col>
      <Col md={7}>
        <div className="pub-venue">{p.venue}</div>
        <div className="pub-title">{p.title}</div>
        <div className="pub-authors">
          {p.authors.map((a, i) => (
            <React.Fragment key={a}>
              {a === 'Jialiang Yan' ? <strong>{a}</strong> : a}
              {i < p.authors.length - 1 && ', '}
            </React.Fragment>
          ))}
        </div>
        <div className="pub-note">{p.note}</div>
        <div className="pub-links">
          {p.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="highlight"
              target="_blank"
              rel="noopener noreferrer"
            >
              [{l.label}]
            </a>
          ))}
        </div>
      </Col>
    </Row>
  )
}

function Publications() {
  return (
    <Container className="pub-content">
      <h2 className="pub-heading">Publications</h2>
      {pubs.map((p) => (
        <PubRow key={p.title} p={p} />
      ))}
      <h3 className="pub-subheading">Software</h3>
      {software.map((p) => (
        <PubRow key={p.title} p={p} />
      ))}
    </Container>
  )
}

export default Publications
