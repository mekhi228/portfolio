import React from 'react';
import styled from 'styled-components';
import { projects } from '../../data/constants';

const Container = styled.div`
    display: flex; flex-direction: column; justify-content: center;
    position: relative; z-index: 1; align-items: center; padding: 50px 0;
`;
const Wrapper = styled.div`
    position: relative; display: flex; justify-content: space-between;
    align-items: center; flex-direction: column; width: 100%; max-width: 1100px; gap: 12px;
`;
const Title = styled.div`
    font-size: 42px; text-align: center; font-weight: 600; margin-top: 20px;
    color: ${({ theme }) => theme.text_primary};
`;
const CardContainer = styled.div`
    display: flex; justify-content: center; align-items: center;
    gap: 28px; flex-wrap: wrap; margin-top: 20px;
`;
const Card = styled.div`
    width: 330px; height: 490px; background-color: ${({ theme }) => theme.card};
    cursor: pointer; border-radius: 10px; box-shadow: 0 0 12px 4px rgba(0,0,0,0.4);
    overflow: hidden; padding: 26px 20px; display: flex; flex-direction: column; gap: 14px;
    transition: all 0.5s ease-in-out;
    &:hover { transform: translateY(-10px); box-shadow: 0 0 50px 4px rgba(0,0,0,0.6); filter: brightness(1.1); }
`;
const Image = styled.img` width: 100%; height: 180px; background-color: ${({ theme }) => theme.white}; border-radius: 10px; object-fit: cover; `;
const Tags = styled.div` width: 100%; display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 4px; `;
const Tag = styled.span` font-size: 12px; font-weight: 400; color: ${({ theme }) => theme.primary}; background-color: ${({ theme }) => theme.primary + 15}; padding: 2px 8px; border-radius: 10px; `;
const Details = styled.div` width: 100%; display: flex; flex-direction: column; gap: 0px; padding: 0px 2px; `;
const ProjectTitle = styled.div` font-size: 20px; font-weight: 600; color: ${({ theme }) => theme.text_secondary}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; `;
const Description = styled.div` font-weight: 400; color: ${({ theme }) => theme.text_secondary + 99}; overflow: hidden; margin-top: 8px; display: -webkit-box; max-width: 100%; -webkit-line-clamp: 3; -webkit-box-orient: vertical; text-overflow: ellipsis; `;

const Projects = () => {
  return (
    <Container id="projects">
      <Wrapper>
        <Title>Projects</Title>
        <CardContainer>
          {projects.map((project) => (
            <Card key={project.id} onClick={() => window.open(project.github, "_blank")}>
              <Image src={project.image} />
              <Tags>{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</Tags>
              <Details>
                <ProjectTitle>{project.title}</ProjectTitle>
                <Description>{project.description}</Description>
              </Details>
            </Card>
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};
export default Projects;