import styled from '@emotion/styled';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import { match } from 'ts-pattern';
import PageLoadingFallback from '@components/common/PageLoadingFallback';
import SharedRecapContent from '@components/user/recap/SharedRecapContent';
import SharedRecapNotice from '@components/user/recap/SharedRecapNotice';
import useSharedRecap from '@hooks/user/useSharedRecap';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const Container = styled.div`
  min-height: 100dvh;
  background: ${FestivalPassColor.DARK};
  color: ${Color.WHITE};
  word-break: keep-all;
  ${colFlex({ align: 'center' })}
`;

function SharedRecap() {
  const { shareToken = '' } = useParams();
  const { state, fetchRecap } = useSharedRecap(shareToken);
  const title = state.kind === 'ready' ? `${state.recap.displayName} 축제 RECAP` : '축제 RECAP';

  return (
    <Container>
      <Helmet>
        <title>{title}</title>
        <meta name="robots" content="noindex" />
        <meta name="theme-color" content={FestivalPassColor.DARK} />
      </Helmet>
      {match(state)
        .with({ kind: 'loading' }, () => <PageLoadingFallback />)
        .with({ kind: 'notFound' }, () => <SharedRecapNotice title="RECAP을 찾을 수 없어요" description="링크가 맞는지 확인해 주세요." />)
        .with({ kind: 'error' }, () => <SharedRecapNotice title="RECAP을 불러오지 못했어요" description="잠시 후 다시 시도해 주세요." onRetry={fetchRecap} />)
        .with({ kind: 'ready' }, ({ recap }) => <SharedRecapContent recap={recap} />)
        .exhaustive()}
    </Container>
  );
}

export default SharedRecap;
