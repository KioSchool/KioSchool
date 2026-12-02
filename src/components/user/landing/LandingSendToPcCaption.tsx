import styled from '@emotion/styled';
import { SEND_TO_PC_COPY } from '@constants/data/landingContent';
import { LandingColor } from '@resources/colors';
import { mobileMediaQuery } from '@styles/globalStyles';

// 폰에서는 시작 버튼 대신 'PC로 링크 보내기'가 보여서, 왜 PC로 넘어가야 하는지 버튼 묶음 아래에 알린다
const Caption = styled.p`
  display: none;
  margin: 12px 0 0;
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  word-break: keep-all;
  color: ${LandingColor.SUB_TEXT};

  ${mobileMediaQuery} {
    display: block;
  }
`;

function LandingSendToPcCaption() {
  return <Caption>{SEND_TO_PC_COPY.caption}</Caption>;
}

export default LandingSendToPcCaption;
