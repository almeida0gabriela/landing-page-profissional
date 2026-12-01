import { pessoa } from '../dados'

function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="container inicio__grade">
        <div>
          <p className="inicio__titulo">{pessoa.titulo}</p>
          <h1>{pessoa.nome}</h1>
          <p className="inicio__frase">{pessoa.frase}</p>
          <div className="botoes">
            <a className="botao botao--principal" href="#projetos">Ver projetos</a>
            <a className="botao botao--secundario" href="#contato">Entrar em contato</a>
          </div>
        </div>
        <img className="inicio__foto" src={pessoa.foto} alt={pessoa.fotoAlt} />
      </div>
    </section>
  )
}

export default Inicio
