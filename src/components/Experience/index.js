import React from 'react';
import styled from 'styled-components';
import { experiences } from '../../data/constants';

const Container = styled.div`
  display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 40px 0px;
`;
const Wrapper = styled.div`
  width: 100%; max-width: 1100px; display: flex; flex-direction: column; align-items: center; gap: 12px;
`;
const Title = styled.div`
  font-size: 42px; font-weight: 600; color: ${({ theme }) => theme.text_primary};
`;
const ExperienceContainer = styled.div`
  width: 100%; display: flex; flex-direction: column; align-items: center; gap: 20px; margin-top: 20px;
`;
const Card = styled.div`
  width: 650px; border-radius: 10px; box-shadow: 0px 4px 24px rgba(23, 92, 230, 0.15);
  padding: 16px; border: 0.1px solid #854CE6; background: ${({ theme }) => theme.card};
  @media (max-width: 768px){ width: 90%; }
`;
const Top = styled.div` display: flex; gap: 12px; `;
const Body = styled.div` display: flex; flex-direction: column; `;
const Role = styled.div` font-size: 18px; font-weight: 600; color: ${({ theme }) => theme.text_primary}; `;
const Company = styled.div` font-size: 14px; font-weight: 500; color: ${({ theme }) => theme.text_secondary}; `;
const Date = styled.div` font-size: 12px; font-weight: 400; color: ${({ theme }) => theme.text_secondary + 80}; `;
const Description = styled.div` font-size: 15px; color: ${({ theme }) => theme.text_primary + 99}; margin-top: 10px; `;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <Title>Experience</Title>
        <ExperienceContainer>
          {experiences.map((exp) => (
            <Card key={exp.id}>
              <Top>
                <Body>
                  <Role>{exp.role}</Role>
                  <Company>{exp.company}</Company>
                  <Date>{exp.date}</Date>
                </Body>
              </Top>
              <Description>{exp.desc}</Description>
            </Card>
          ))}
        </ExperienceContainer>
      </Wrapper>
    </Container>
  );
};

export default Experience;