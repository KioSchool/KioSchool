import { RefObject } from 'react';
import styled from '@emotion/styled';
import { RiInformationLine } from '@remixicon/react';
import NewAppInput from '@components/common/input/NewAppInput';
import { ACCOUNT_HOLDER_MANUAL } from '@constants/data/accountData';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding: 14px;
  border: 1px solid ${Color.KIO_ORANGE_ICON_BG};
  border-radius: 10px;
  background: ${Color.KIO_ORANGE_FAINT};
  gap: 12px;
  ${colFlex({ justify: 'center', align: 'start' })};
`;

const Notice = styled.div`
  gap: 8px;
  ${rowFlex({ justify: 'start', align: 'start' })};
`;

const NoticeIcon = styled(RiInformationLine)`
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  color: ${Color.KIO_ORANGE_DARK};
`;

const NoticeText = styled.div`
  font-size: 13px;
  line-height: 1.5;
  word-break: keep-all;
  color: ${Color.TEXT_DEFAULT};
`;

const NoticeTitle = styled.strong`
  display: block;
  font-size: 14px;
  font-weight: 700;
  text-wrap: balance;
  color: ${Color.TEXT_STRONG};
`;

const FieldContainer = styled.div`
  width: 100%;
  gap: 4px;
  ${colFlex({ justify: 'center', align: 'start' })};
`;

const Label = styled.div`
  font-size: 16px;
  font-weight: 700;
`;

const HolderInput = styled(NewAppInput)`
  border: 2px solid ${Color.KIO_ORANGE};
`;

interface AccountHolderFieldProps {
  inputRef: RefObject<HTMLInputElement>;
}

function AccountHolderField({ inputRef }: AccountHolderFieldProps) {
  return (
    <Container>
      <Notice>
        <NoticeIcon />
        <NoticeText>
          <NoticeTitle>{ACCOUNT_HOLDER_MANUAL.NOTICE_TITLE}</NoticeTitle>
          {ACCOUNT_HOLDER_MANUAL.NOTICE_DESCRIPTION}
        </NoticeText>
      </Notice>
      <FieldContainer>
        <Label>{ACCOUNT_HOLDER_MANUAL.LABEL}</Label>
        <HolderInput
          placeholder={ACCOUNT_HOLDER_MANUAL.PLACEHOLDER}
          type={'text'}
          ref={inputRef}
          width={'100%'}
          height={50}
          maxLength={ACCOUNT_HOLDER_MANUAL.MAX_LENGTH}
          autoFocus
        />
      </FieldContainer>
    </Container>
  );
}

export default AccountHolderField;
