import styled from "styled-components";
import { theme } from "../styles/Theme.styled";

export const Button = styled.button`
      background: linear-gradient(
    45deg,
    ${theme.colors.gradientDark} 0%,
    #ff6969 10%,
    #a0fffd 20%,
    ${theme.colors.gradientLight} 30%,
    ${theme.colors.gradientDark} 40%,
    #ff6969 50%,
    #a0fffd 60%,
    ${theme.colors.gradientLight} 70%,
    ${theme.colors.gradientDark} 80%,
    #ff6969 90%,
    #a0fffd 100%
  );
    background-size: 400% 400%;
    color: white;
    font-size: 22px;
    font-family: ${theme.fonts.secondery};
    font-weight: 600;
    padding: 15px 30px;
    border-radius: 15px;
    border: none;
    cursor: pointer;
    animation: gradientShift 10s ease infinite;
    
    @keyframes gradientShift {
    0% {
      background-position: 0% 50%;
    }
    25% {
      background-position: 100% 0%;
    }
    50% {
      background-position: 100% 100%;
    }
    75% {
      background-position: 0% 100%;
    }
    100% {
      background-position: 0% 50%;
    }
    
  }
`;

