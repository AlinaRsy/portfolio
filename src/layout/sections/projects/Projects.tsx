import styled from "styled-components";
import { SectionHead } from "../../../components/sectionHead/SectionHead";
import { Project } from "../../../components/project/Project";
import proj1 from "../../../assets/images/project1.jpg";
import proj2 from "../../../assets/images/project2.jpg";
import proj3 from "../../../assets/images/project3.jpg";
import proj4 from "../../../assets/images/project4.jpg";
import proj5 from "../../../assets/images/project5.jpg";
import proj6 from "../../../assets/images/project6.jpg";
import { Container } from "../../../components/Container";
import { Tabs } from "../../../components/tabs/Tabs";
import { useState } from "react";
import { sectionIdType } from "../../../types/types";
import { AnimatePresence, motion } from "motion/react";
export type TabItem = {
  title: string;
  status: string;
};
const tabsItems: TabItem[] = [
  {
    title: "All",
    status: "all",
  },
  {
    title: "SPA",
    status: "spa",
  },
  {
    title: "React",
    status: "react",
  },
  {
    title: "Landing",
    status: "landing",
  },
];
type ProjectType = "spa" | "react" | "landing";
type Project = {
  id: number;
  title: string;
  description: string;
  stack: string[];
  image: string;
  type: ProjectType;
};
const projects: Project[] = [
  {
    id: 1,
    title: "Project Tile goes here",
    description:
      "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
    stack: ["HTML", "JavaScript", "SASS", "React"],
    image: proj1,
    type: "spa",
  },
  {
    id: 2,
    title: "Project Tile goes here",
    description:
      "This is sample project description random things are here in description This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
    stack: ["HTML", "JavaScript", "SASS", "React"],
    image: proj2,
    type: "react",
  },
  {
    id: 3,
    title: "Project Tile goes here",
    description:
      "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
    stack: ["HTML", "JavaScript", "SASS", "React"],
    image: proj3,
    type: "landing",
  },
  {
    id: 4,
    title: "Project Tile goes here",
    description:
      "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
    stack: ["HTML", "JavaScript", "SASS", "React"],
    image: proj4,
    type: "react",
  },
  {
    id: 5,
    title: "Project Tile goes here",
    description:
      "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
    stack: ["HTML", "JavaScript", "SASS", "React"],
    image: proj5,
    type: "spa",
  },
  {
    id: 6,
    title: "Project Tile goes here",
    description:
      "This is sample project description random things are here in description This is sample project lorem ipsum generator for dummy content",
    stack: ["HTML", "JavaScript", "SASS", "React"],
    image: proj6,
    type: "landing",
  },
];
export function Projects({ id }: sectionIdType) {
  const [activeTab, setActiveTab] = useState("all");
  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.type === activeTab);
  return (
    <StyledProjects id={id}>
      <Container>
        <SectionHead
          title="Projects"
          description="Things I’ve built so far"
          margin="50px"
        />
        <Tabs
          tabsItems={tabsItems}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <ProjectsWrapper>
          <AnimatePresence>
          {filteredProjects.map((project, index) => (
    <motion.div
      key={project.id}
      layout
      initial={{ 
        opacity: 0, 
        filter: "blur(10px)",
        y: 20
      }}
      animate={{ 
        opacity: 1, 
        filter: "blur(0px)",
        y: 0,
        transition: {
          delay: index * 0.1,
          duration: 0.5,
          ease: [0.25, 0.1, 0.25, 1] 
        }
      }}
      exit={{ 
        opacity: 0, 
        filter: "blur(10px)",
        transition: { duration: 0.2 }
      }}
    >
      <Project {...project} />
    </motion.div>
  ))}
          </AnimatePresence>
        </ProjectsWrapper>
      </Container>
    </StyledProjects>
  );
}
const StyledProjects = styled.section`
  background: white;
  position: relative;
`;
const ProjectsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(325px, 1fr));
  gap: 34px;
`;
