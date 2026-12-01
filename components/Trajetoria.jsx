import { trajetoria } from '../dados'

function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container container--texto">
        <h2>Trajetória</h2>
        <ol className="linha-tempo">
          {trajetoria.map((marco) => (
            <li key={marco.id}>
              <span className="linha-tempo__ano">{marco.ano}</span>
              <h3>{marco.titulo}</h3>
              <p>{marco.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Trajetoria
