import { contatos } from '../dados'

function Contato() {
  return (
    <section id="contato" className="secao secao--alt">
      <div className="container container--texto">
        <h2>Contato</h2>
        <p>Quer conversar sobre estágio ou projetos? Fale comigo:</p>
        <ul className="contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <strong>{contato.rotulo}:</strong>{' '}
              <a href={contato.href} target="_blank" rel="noreferrer">{contato.texto}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contato
