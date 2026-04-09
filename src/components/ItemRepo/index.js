
import { ItemContainer } from "./style";

export default function ItemRepo({repo}) {
  return (
    <ItemContainer>
        <h3>{repo.name}</h3>
        <p>{repo.full_name}</p>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">Ver Repositório</a> <br />
        <a href="#" className="remove">Remover</a>
        <hr />
    </ItemContainer>
  )
}
