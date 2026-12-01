import { pessoa } from '../dados'

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <p>{pessoa.nome} · {pessoa.cidade} · {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}

export default Rodape
