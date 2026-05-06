import styled from "styled-components";
import { theme } from "../../styles/Theme.styled";
import { MenuItemsType } from "../../types/types";
type MenuProps = {
  color?: string;
  size?: string;
  weight?: string;
  menuItems: MenuItemsType;
  onNavigate: (sectionId: string) => void;
};
type MenuStyleProps = {
  color?: string;
  size?: string;
  weight?: string;
};
export function Menu(props: MenuProps) {
  return (
    <StyledMenu>
      <StyledList>
        {props.menuItems.map((item, index) => (
          <StyledMenuItem
            key={index}
            color={props.color}
            size={props.size}
            weight={props.weight}
          >
            <a
              onClick={(e) => {
                e.preventDefault();
                props.onNavigate(item.sectionId);
              }}
              href={`#${item.sectionId}`}
            >
              {item.title}
            </a>
          </StyledMenuItem>
        ))}
      </StyledList>
    </StyledMenu>
  );
}
const StyledMenu = styled.nav``;
const StyledList = styled.ul<MenuStyleProps>`
  display: flex;
  gap: 52px;
  @media ${theme.media.tabletMax} {
    gap: 44px;
    align-items: center;
    flex-direction: column;
  }
`;
const StyledMenuItem = styled.li<MenuStyleProps>`
  font-family: ${theme.fonts.secondery};
  color: ${(props) => props.color || "black"};
  font-size: ${(props) => props.size || "18px"};
  font-weight: ${(props) => props.weight || "400"};
  a {
    color: inherit;
    white-space: nowrap;
    transition: .2s;
    &:hover{
        color: ${theme.colors.primery};
    }
  }
`;
