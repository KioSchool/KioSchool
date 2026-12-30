import styled from '@emotion/styled';
import PassBadge from '@components/admin/festival-pass/common/PassBadge';
import { FestivalPassColor } from '@resources/colors';
import recapPosters from '@resources/image/festival-pass/recapPosters.webp';
import { colFlex } from '@styles/flexStyles';

const CHECK_SIZE = 64;

const Container = styled.section`
  height: 400px;
  box-sizing: border-box;
  padding: 0 48px;
  border-radius: 24px;
  background: url(${recapPosters}) left 530px top 40px no-repeat,
    conic-gradient(#fed425 25%, #ffc70b 0 50%, #fed425 0 75%, #ffc70b 0) 0 0 / ${CHECK_SIZE * 2}px ${CHECK_SIZE * 2}px;
  color: ${FestivalPassColor.DARK};
  word-break: keep-all;
  ${colFlex({ justify: 'center', align: 'start' })}
`;

const Title = styled.h2`
  margin: 18px 0 28px;
  font-size: 44px;
  line-height: 58px;
`;

const Description = styled.p`
  margin: 0;
  font-size: 18px;
  line-height: 30px;
`;

function RecapExampleBanner() {
  return (
    <Container>
      <PassBadge tone="dark">예시</PassBadge>
      <Title>
        축제가 끝나면
        <br />
        RECAP을 만들어 드려요
      </Title>
      <Description>
        40초 동영상, 감사 포스터, 별명 카드를 받아요.
        <br />
        손님에게 전하는 감사 인사로 올려 보세요.
      </Description>
    </Container>
  );
}

export default RecapExampleBanner;
