import styled from 'styled-components';
import logo from '../../imagens/logo.svg';


const LogoContainer = styled.div`
  display: flex;
`
const LogoImage = styled.img`
 margin-right: 5px;
`

function Logo() {
  return (
    <LogoContainer>
      <LogoImage src={logo} alt="Logo" className="logo-img"></LogoImage>
      <p><strong>SENAI Book</strong></p>
    </LogoContainer>
  );
}

export default Logo;