import styled, { css } from "styled-components";
import { Socials } from "../../components/socials/Socials";
import { theme } from "../../styles/Theme.styled";
import { Menu } from "../../components/menu/Menu";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { MenuItemsType } from "../../types/types";

type NavigationProps = {
  menuItems: MenuItemsType;
  onNavigate: (sectionId: string) => void;
};

export function MobileMenu({ menuItems, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleBurgerClick = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    setMounted(true);

    // Проверяем ширину экрана
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 992); // или ваш брейкпоинт tabletMax
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Заглушка в хедере
  return (
    <BurgerPlaceholder>
      {/* Рендерим портал ТОЛЬКО на мобильных */}
      {mounted &&
        isMobile &&
        createPortal(
          <>
            <MobileMenuPopup isOpen={isOpen}>
              <Menu
                menuItems={menuItems}
                onNavigate={(sectionId) => {
                  onNavigate(sectionId);
                  setIsOpen(false);
                }}
                size="24px"
                color={theme.colors.darkGrey}
                weight="500"
              />
              <Socials color={theme.colors.darkGrey} />
            </MobileMenuPopup>
            <BurgerButton onClick={handleBurgerClick} isOpen={isOpen}>
              <span></span>
            </BurgerButton>
          </>,
          document.body
        )}
    </BurgerPlaceholder>
  );
}

const BurgerPlaceholder = styled.div`
  display: none;
  width: 40px;
  height: 40px;

  @media ${theme.media.tabletMax} {
    display: block;
  }
`;

const MobileMenuPopup = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  background-color: #93efff;
  z-index: 100000;
  display: none;

  ${(props) =>
    props.isOpen &&
    css`
      display: flex;
      gap: 44px;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    `}
`;

const BurgerButton = styled.button<{ isOpen: boolean }>`
  position: fixed;
  z-index: 100001;
  top: 30px;
  right: 20px;
  width: 40px;
  height: 40px;
  cursor: pointer;
  background: transparent;
  border: none;

  span,
  &::before,
  &::after {
    position: absolute;
    left: 0;
    display: block;
    width: 100%;
    height: 3px;
    background-color: ${theme.colors.darkGrey};
    border-radius: 3px;
    transition: all 0.3s ease;
  }

  span {
    top: 50%;
    transform: translateY(-50%);
    opacity: ${(props) => (props.isOpen ? 0 : 1)};
  }

  &::before {
    content: "";
    top: ${(props) => (props.isOpen ? "50%" : "8px")};
    transform: ${(props) =>
      props.isOpen ? "translateY(-50%) rotate(45deg)" : "none"};
  }

  &::after {
    content: "";
    bottom: ${(props) => (props.isOpen ? "50%" : "8px")};
    transform: ${(props) =>
      props.isOpen ? "translateY(50%) rotate(-45deg)" : "none"};
  }
`;