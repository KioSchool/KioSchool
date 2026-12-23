import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

export type AuthNoteKind = 'help' | 'error' | 'success';

export interface AuthFieldNote {
  text: string;
  kind: AuthNoteKind;
}

const NOTE_COLOR: Record<AuthNoteKind, string> = {
  help: Color.TEXT_SUBTLE,
  error: Color.RED,
  success: Color.GREEN,
};

const Container = styled.div`
  width: 100%;
  gap: 8px;
  ${colFlex()}
`;

const LabelRow = styled.div`
  gap: 8px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Label = styled.label`
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  font-weight: 500;
  line-height: 1.45;
`;

const Body = styled.div`
  width: 100%;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const Note = styled.p<{ kind: AuthNoteKind }>`
  margin: 0;
  color: ${({ kind }) => NOTE_COLOR[kind]};
  font-size: 13px;
  line-height: 1.45;
  word-break: keep-all;
`;

interface AuthFieldProps {
  label: string;
  htmlFor?: string;
  labelAside?: ReactNode;
  note?: AuthFieldNote | null;
  children: ReactNode;
  className?: string;
}

function AuthField({ label, htmlFor, labelAside, note, children, className }: AuthFieldProps) {
  return (
    <Container className={className}>
      <LabelRow>
        <Label htmlFor={htmlFor}>{label}</Label>
        {labelAside}
      </LabelRow>
      <Body>{children}</Body>
      {note && (
        <Note id={htmlFor && `${htmlFor}-note`} kind={note.kind} aria-live="polite">
          {note.text}
        </Note>
      )}
    </Container>
  );
}

export default AuthField;
