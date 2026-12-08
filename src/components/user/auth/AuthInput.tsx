import { useEffect, useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RiCheckLine, RiEyeLine, RiEyeOffLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

const Container = styled.div<{ isError: boolean; isDone: boolean }>`
  flex: 1;
  min-width: 0;
  height: 48px;
  box-sizing: border-box;
  padding: 0 16px;
  border: 1px solid ${({ isError }) => (isError ? Color.RED : Color.DISABLED_GREY)};
  border-radius: 8px;
  background: ${({ isDone }) => (isDone ? Color.LIGHT_GREY : Color.WHITE)};
  gap: 8px;
  ${rowFlex({ align: 'center' })}

  &:focus-within {
    border-color: ${({ isError }) => (isError ? Color.RED : Color.KIO_ORANGE)};
  }
`;

const Input = styled.input<{ isDone: boolean }>`
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: ${({ isDone }) => (isDone ? Color.TEXT_SUBTLE : Color.TEXT_STRONG)};
  font-family: inherit;
  font-size: 15px;

  &::placeholder {
    color: ${Color.TEXT_HINT};
  }

  ${mobileMediaQuery} {
    font-size: 16px;
  }
`;

const VisibilityButton = styled.button`
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  color: ${Color.TEXT_HINT};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:hover {
    color: ${Color.TEXT_SUBTLE};
  }
`;

const DoneIcon = styled(RiCheckLine)`
  flex-shrink: 0;
  color: ${Color.GREEN};
`;

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isError?: boolean;
  isDone?: boolean;
}

function AuthInput({ isError = false, isDone = false, type, autoFocus, ...inputProps }: AuthInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && isPasswordShown ? 'text' : type;

  useEffect(() => {
    // 첫 로드에는 앱 셸이 #root를 감춘 채 그려 React의 autoFocus가 무시된다. 셸을 걷는 layout effect 뒤에 맞춘다
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const handleVisibilityClick = () => {
    setIsPasswordShown((prev) => !prev);
  };

  return (
    <Container isError={isError} isDone={isDone}>
      <Input {...inputProps} ref={inputRef} type={inputType} isDone={isDone} readOnly={isDone || inputProps.readOnly} aria-invalid={isError} />
      {isPassword && (
        <VisibilityButton type="button" onClick={handleVisibilityClick} aria-label={isPasswordShown ? '비밀번호 숨기기' : '비밀번호 보기'}>
          {isPasswordShown && <RiEyeOffLine size={20} />}
          {!isPasswordShown && <RiEyeLine size={20} />}
        </VisibilityButton>
      )}
      {isDone && <DoneIcon size={20} aria-hidden="true" />}
    </Container>
  );
}

export default AuthInput;
