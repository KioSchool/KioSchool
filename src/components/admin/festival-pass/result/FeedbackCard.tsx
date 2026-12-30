import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { USER_ROUTES } from '@constants/routes';
import { adminUserAtom } from '@jotai/admin/atoms';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { saveInquiryDraft } from '@utils/inquiryDraft';

const Container = styled.section`
  padding: 20px 28px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 20px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.CAPTION};
  font-size: 14px;
  line-height: 1.6;
`;

function FeedbackCard() {
  const user = useAtomValue(adminUserAtom);

  const handleOpenInquiry = () => {
    saveInquiryDraft({ title: '축제 패스 의견', contentPlaceholder: '불편했던 점이나 필요한 기능을 적어 주세요', replyEmail: user.email ?? undefined });
    window.open(USER_ROUTES.CONTACT, '_blank', 'noopener');
  };

  return (
    <Container>
      <div>
        <Title>축제 패스, 써 보니 어땠나요?</Title>
        <Description>불편했던 점이나 필요한 기능을 알려 주세요. 다음 축제 전에 고칠게요.</Description>
      </div>
      <PassButton width={132} height={40} font={15} variant="outline" onClick={handleOpenInquiry}>
        의견 보내기
      </PassButton>
    </Container>
  );
}

export default FeedbackCard;
