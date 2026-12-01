import { pessoa, menu } from '../dados'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho__barra">
        <a href="#inicio" className="cabecalho__nome">{pessoa.nome}</a>
        <nav aria-label="Seções da página">
          <ul className="cabecalho__menu">
            {menu.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
