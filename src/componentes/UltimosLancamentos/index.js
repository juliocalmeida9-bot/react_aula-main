import { livros } from "./dadosUltimosLacamentos"
import styled from "styled-components"
import { Titulo } from "../Titulo"
import CardRecomenda from "../CardRecomenda"
import imagemLivro from '../../imagens/livro2.png'

const UltimosLancamentosContainer = styled.section`
    background-color: #EBECEE;
    padding: 20px;
    display: flex;
    flex-direction: column;
`

const NovosLivrosContainer = styled.div`
margin-top: 30px;
display: flex;
width: 100%;
justify-content: center;
cursor: pointer;
`

function UltimosLancamentos() {
    return (
        <UltimosLancamentosContainer>
            <Titulo 
            cor={"#000"} 
            tamanhoFonte={"36px"}
            corFundo={"#b42323"}
            >ULTIMOS LANÇAMENTOS</Titulo>
            <NovosLivrosContainer>
            {livros.map(livro => (
                <img src={livro.src} />
            ))}
            </NovosLivrosContainer>
            <CardRecomenda
            titulo="Talvez você se interesse por..."
            subtitulo="Angular 11"
            descricao="Construindo um aplicação integrada com a plataforma Google."
            img={imagemLivro}
            />
        </UltimosLancamentosContainer >
    )
}

export default UltimosLancamentos;