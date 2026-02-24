import React from 'react';
import styled from 'styled-components';
import { Bio } from '../../data/constants';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const FooterContainer = styled.div`
  width: 100%; padding: 2rem 0; display: flex; justify-content: center;
`;
const FooterWrapper = styled.footer`
  width: 100%; max-width: 1200px; display: flex; flex-direction: column; gap: 14px; align-items: center; padding: 1rem; color: ${({ theme }) => theme.text_primary};
`;
const Logo = styled.h1` font-weight: 600; font-size: 20px; color: ${({ theme }) => theme.primary}; `;
const SocialIcons = styled.div` display: flex; margin-top: 1rem; `;
const SocialIcon = styled.a` display: inline-block; margin: 0 1rem; font-size: 1.5rem; color: ${({ theme }) => theme.text_primary}; transition: color 0.2s ease-in-out; &:hover { color: ${({ theme }) => theme.primary}; } `;
const Copyright = styled.p` margin-top: 1.5rem; font-size: 0.9rem; color: ${({ theme }) => theme.text_secondary}; text-align: center; `;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterWrapper>
        <Logo>{Bio.name}</Logo>
        <SocialIcons>
          <SocialIcon href={Bio.linkedin} target="display"><FaLinkedin /></SocialIcon>
          <SocialIcon href={Bio.github} target="display"><FaGithub /></SocialIcon>
        </SocialIcons>
        <Copyright>&copy; 2026 {Bio.name}. All rights reserved.</Copyright>
      </FooterWrapper>
    </FooterContainer>
  );
};

export default Footer;