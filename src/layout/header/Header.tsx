import styled from "styled-components";
import { Logo } from "../../components/logo/Logo";
import { HeaderNavigation } from "./HeaderNavigation";
import { FlexWrapper } from "../../components/FlexWrapper";
import { Container } from "../../components/Container";
import { MobileMenu } from "./MobileMenu";
import { theme } from "../../styles/Theme.styled";
import { NavigateFunctionType } from "../../types/types";
import { useEffect, useState } from "react";
const menuItems = [
  { title: "Home", sectionId: "main" },
  { title: "About", sectionId: "main" },
  { title: "Tech Stack", sectionId: "stack" },
  { title: "Projects", sectionId: "projects" },
  { title: "Contact", sectionId: "mail" },
];
export function Header({ onNavigate }: NavigateFunctionType) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <StyledHeader className={scrolled ? "scrolled" : ""}>
      <Container>
        <FlexWrapper justify="space-between" align="center" gap="20px">
          <Logo iconId="logoGradientSvg" />
          <HeaderNavigation menuItems={menuItems} onNavigate={onNavigate} />
          <MobileMenu menuItems={menuItems} onNavigate={onNavigate} />
        </FlexWrapper>
      </Container>
    </StyledHeader>
  );
}

const StyledHeader = styled.header`
  padding: 22px 0;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  transition:
    background-color 0.3s ease,
    backdrop-filter 0.3s ease,
    box-shadow 0.3s ease;
  &.scrolled {
    background-color: rgba(255, 255, 255, 0.429);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
  @media ${theme.media.mobile} {
    padding: 15px 0;
  }
`;
