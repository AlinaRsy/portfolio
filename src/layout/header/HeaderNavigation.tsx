import styled from "styled-components";
import { Socials } from "../../components/socials/Socials";
import { theme } from "../../styles/Theme.styled";
import { Menu } from "../../components/menu/Menu";
import { MenuItemsType } from "../../types/types";
type NavigationProps = {
    menuItems: MenuItemsType,
    onNavigate: (sectionId: string) => void
}
export function HeaderNavigation({menuItems, onNavigate}:NavigationProps) {
    return (
        <StyledHeaderNavigation>
            <Menu menuItems={menuItems} onNavigate={onNavigate} size="20px" color={theme.colors.darkGrey} weight="500" />
            <Socials color={theme.colors.darkGrey}/>
        </StyledHeaderNavigation>
    )
}
const StyledHeaderNavigation = styled.div`
    display: flex;
    align-items: center;
    gap: 52px;

    @media ${theme.media.tabletMax} {
        display: none;
    }
`