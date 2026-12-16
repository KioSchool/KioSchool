import styled from '@emotion/styled';
import { RiCheckLine, RiMailLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

type AuthStatusKind = 'mail' | 'done';

const ICON_SIZE = 28;

const Circle = styled.div<{ kind: AuthStatusKind }>`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${({ kind }) => (kind === 'done' ? Color.GREEN_FAINT : Color.KIO_ORANGE_FAINT)};
  color: ${({ kind }) => (kind === 'done' ? Color.GREEN : Color.KIO_ORANGE)};
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface AuthStatusIconProps {
  kind: AuthStatusKind;
}

function AuthStatusIcon({ kind }: AuthStatusIconProps) {
  return (
    <Circle kind={kind} aria-hidden="true">
      {kind === 'mail' && <RiMailLine size={ICON_SIZE} />}
      {kind === 'done' && <RiCheckLine size={ICON_SIZE} />}
    </Circle>
  );
}

export default AuthStatusIcon;
