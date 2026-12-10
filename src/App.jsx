import { useState } from 'react'

const GH = 'https://github.com/antoniojramos-dev'
const LI = 'https://www.linkedin.com/in/ant%C3%B4nio-jos%C3%A9-ramos-cunha-748ab63a8'
const EM = 'antoniojose040408@gmail.com'
const skills = ['UI/UX Design', 'Prototipação', 'Experiência do usuário', 'Python', 'React', 'Desenvolvimento front-end', 'Lógica de programação', 'Avaliação de riscos', 'Trabalho em equipe']
const certs = ['Python Basics', 'Create High-Fidelity Designs and Prototypes in Figma', 'Building AI Agents: Fundamentals to Advanced', 'Design de Experiência e Prototipação', 'Learn Tailwind CSS']

const Tags = ({ l }) => <p>{l.map(x => <span className="t" key={x}>{x}</span>)}</p>
const Btn = ({ p, ...r }) => <a className={'b' + (p ? ' p' : '')} target="_blank" rel="noopener noreferrer" {...r} />
const Sec = ({ id, t, children }) => <section id={id}><h2>{t}</h2>{children}</section>

export default function App() {
  const [ok, setOk] = useState(false)
  const copy = () => navigator.clipboard?.writeText(EM).then(() => setOk(true))
  return (
    <div className="w">
      <nav>{[['sobre', 'Sobre'], ['skills', 'Competências'], ['projetos', 'Projetos'], ['contato', 'Contato']].map(([i, n]) => <a key={i} href={'#' + i}>{n}</a>)}</nav>
      <div className="hero">
        <p className="mu">Estudante de Engenharia da Computação, São Luís (MA)</p>
        <h1>Antônio José <span>Ramos Cunha</span></h1>
        <p className="mu" style={{ maxWidth: '36rem' }}>Uno design de interfaces e desenvolvimento front-end para criar produtos digitais claros e fáceis de usar. Busco uma oportunidade de estágio em tecnologia.</p>
        <Btn p href={GH}>GitHub</Btn><Btn href={LI}>LinkedIn</Btn><Btn href={'mailto:' + EM} target="_self">E-mail</Btn>
      </div>
      <Sec id="sobre" t="Sobre mim">
        <p>Sou graduando em Engenharia da Computação no CEUMA (2026 a 2031), em São Luís. Tenho forte interesse em desenvolvimento de software e em design de experiência do usuário. Acredito que bons produtos digitais nascem do equilíbrio entre qualidade técnica e uma experiência pensada para as pessoas.</p>
        <p>Trabalho com UI/UX, criando layouts organizados, hierarquia visual e protótipos, e aprofundo meus estudos em Python e React para levar ideias do protótipo à implementação.</p>
      </Sec>
      <Sec id="skills" t="Competências e certificados"><Tags l={skills} /><Tags l={certs} /></Sec>
      <Sec id="projetos" t="Projetos">
        <p className="mu">Código-fonte, estudos e projetos em andamento, sempre atualizados no meu perfil.</p>
        <Btn p href={GH + '?tab=repositories'}>Abrir repositórios</Btn>
      </Sec>
      <Sec id="contato" t="Contato">
        <Btn href={'mailto:' + EM} target="_self">{EM}</Btn><Btn href={LI}>LinkedIn</Btn><Btn href={GH}>GitHub</Btn>
        <p><button className="b" onClick={copy}>{ok ? 'E-mail copiado' : 'Copiar e-mail'}</button></p>
      </Sec>
      <p className="mu" style={{ padding: '2rem 0' }}>© {new Date().getFullYear()} Antônio José Ramos Cunha</p>
    </div>
  )
}
