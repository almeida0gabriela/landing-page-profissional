import { pessoa } from '../dados'

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container container--texto">
        <h2>Sobre mim</h2>
        <p>{pessoa.sobre}</p>
        <p className="secao__detalhe">{pessoa.cidade}</p>
      </div>
    </section>
  )
}

export default Sobre
