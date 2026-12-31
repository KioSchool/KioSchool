import { InputHTMLAttributes } from 'react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.label`
  flex: 1;
  min-width: 0;
  gap: 6px;
  ${colFlex()}
`;

const Label = styled.span`
  color: ${Color.TEXT_DEFAULT};
  font-size: 14px;
`;

const InputBox = styled.span`
  min-height: 50px;
  box-sizing: border-box;
  padding: 0 14px;
  gap: 12px;
  border: 1px solid ${Color.HEAVY_GREY};
  border-radius: 8px;
  background: ${Color.WHITE};
  ${rowFlex({ align: 'center' })}

  &:focus-within {
    border-color: ${Color.KIO_ORANGE};
  }
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: ${Color.TEXT_STRONG};
  font-size: 16px;

  &:focus {
    outline: none;
  }
`;

const Suffix = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  white-space: nowrap;
`;

const Hint = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  line-height: 1.5;
`;

interface DialogFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  suffix?: string;
}

function DialogField({ label, hint, suffix, ...inputProps }: DialogFieldProps) {
  return (
    <Container>
      <Label>{label}</Label>
      <InputBox>
        <Input {...inputProps} />
        {suffix && <Suffix>{suffix}</Suffix>}
      </InputBox>
      {hint && <Hint>{hint}</Hint>}
    </Container>
  );
}

export default DialogField;
