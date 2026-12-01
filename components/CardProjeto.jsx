function CardProjeto({ projeto }) {
  return (
    <article className="projeto">
      <img src={projeto.imagem} alt={projeto.imagemAlt} loading="lazy" />
      <div className="projeto__corpo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <ul className="etiquetas">
          {projeto.tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="projeto__links">
          <a href={projeto.codigo} target="_blank" rel="noreferrer">Código no GitHub</a>
          {projeto.online && (
            <a href={projeto.online} target="_blank" rel="noreferrer">Versão online</a>
          )}
        </div>
      </div>
    </article>
  )
}

export default CardProjeto
