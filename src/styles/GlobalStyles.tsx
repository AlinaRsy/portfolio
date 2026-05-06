import { createGlobalStyle } from "styled-components";
import { theme } from "./Theme.styled";

export const GlobalStyles = createGlobalStyle`
    *, *::before, *:after{
        padding: 0;
        margin: 0;
        border: 0;
        box-sizing: border-box;
    }
   body{
    margin: 0;
    background-color: white;
    font-family: ${theme.fonts.primery};
    min-width: 375px;
   }
   section{
    padding: 100px 0;
    @media ${theme.media.tabletMax}{
        padding: 80px 0;
    }
    @media ${theme.media.tablet}{
        padding: 60px 0;
    }
    @media ${theme.media.mobile}{
        padding: 50px 0;
    }
   }
    a{
        text-decoration: none;
    }
    ul{
        list-style: none;
    }
    button{
        cursor: pointer;
        background-color: unset;
    }
    h1,h2,h3,h4,h5,h6{
        line-height: 1;
        font-size: 1rem;
    }

  ::-webkit-scrollbar {
    width: 12px;
  }
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(
      180deg,
      ${theme.colors.gradientLight} 0%,
      ${theme.colors.gradientDark} 100%
    );
    border-radius: 10px;
    border: 2px solid transparent;
    background-clip: padding-box;
  }
`

