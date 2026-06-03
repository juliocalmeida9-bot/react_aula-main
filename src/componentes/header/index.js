import Logo from '../Logo';
import OpcoesHeader from '../OpçoesHeader';
import Icones from '../IconeHeader'
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color:#fff;
  display: flex;
  justify-content: center;
`

function Header() {
    return (
        <HeaderContainer>
            <Logo></Logo>
            <OpcoesHeader></OpcoesHeader>
            <Icones></Icones>
        </HeaderContainer>
    )

}

export default Header;