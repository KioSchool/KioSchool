import { ReactNode } from 'react';
import styled from '@emotion/styled';
import AppContainer from '@components/common/container/AppContainer';
import LegalLinks from '@components/common/footer/LegalLinks';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

const Container = styled.div`
  width: 400px;
  max-width: calc(100vw - 32px);
  padding: 120px 0 64px;
  ${colFlex({ align: 'center' })}

  ${mobileMediaQuery} {
    padding: 56px 0 48px;
  }
`;

const Header = styled.div`
  width: 100%;
  margin-bottom: 32px;
  gap: 8px;
  ${colFlex()}
`;

const IconArea = styled.div`
  margin-bottom: 16px;
`;

const Title = styled.h1`
  margin: 0;
  color: ${Color.TEXT_STRONG};
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;

  ${mobileMediaQuery} {
    font-size: 22px;
  }
`;

const Description = styled.p`
  margin: 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  line-height: 1.65;
  white-space: pre-line;
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

const AuthLegalLinks = styled(LegalLinks)`
  margin-top: 48px;
`;

interface AuthLayoutProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
}

function AuthLayout({ title, description, icon, children }: AuthLayoutProps) {
  return (
    <AppContainer useFlex={colFlex({ align: 'center' })} useTitle={false} useFullHeight={true}>
      <Container>
        <Header>
          {icon && <IconArea>{icon}</IconArea>}
          <Title>{title}</Title>
          {description && <Description>{description}</Description>}
        </Header>
        {children}
        <AuthLegalLinks />
      </Container>
    </AppContainer>
  );
}

export default AuthLayout;
