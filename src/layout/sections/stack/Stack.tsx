import styled from "styled-components";
import { SectionHead } from "../../../components/sectionHead/SectionHead";
import { Icon } from "../../../components/icon/Icon";
import { Container } from "../../../components/Container";
import { theme } from "../../../styles/Theme.styled";
import { sectionIdType } from "../../../types/types";
import { Fade } from "react-awesome-reveal";
const stack = [
  "html",
  "css",
  "js",
  "react",
  "redux",
  "bootstrap",
  "tailwind",
  "sass",
  "git",
  "greensock",
  "vscode",
  "github",
];
export function Stack({ id }: sectionIdType) {
  return (
    <StyledStack id={id}>
      <Container>
        <SectionHead
          title="My Tech Stack"
          description="Technologies I’ve been working with recently"
        />
        <SkillsWrapper>
          <Fade cascade={true} damping={0.07} direction={"up"} triggerOnce={false}>
          {stack.map((item, index) => (
            
              <Skill>
                <Icon
                  key={item}
                  iconId={`st${index + 1}Svg`}
                  width="100"
                  height="100"
                />
              </Skill>
            
          ))}
          </Fade>
        </SkillsWrapper>
      </Container>
    </StyledStack>
  );
}
const StyledStack = styled.section`
  position: relative;
  background: white;
`;
const SkillsWrapper = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 100px;
  @media ${theme.media.mobile} {
    gap: 50px;
    grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
  }
`;
const Skill = styled.li`
  display: flex;
  justify-content: center;
`;
