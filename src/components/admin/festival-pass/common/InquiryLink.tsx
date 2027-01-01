import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { USER_ROUTES } from '@constants/routes';
import { InquiryDraft, saveInquiryDraft } from '@utils/inquiryDraft';

const TextLink = styled(Link)`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
`;

interface InquiryLinkProps {
  draft: InquiryDraft;
  children: string;
}

function InquiryLink({ draft, children }: InquiryLinkProps) {
  return (
    <TextLink to={USER_ROUTES.CONTACT} target="_blank" rel="noopener noreferrer" onClick={() => saveInquiryDraft(draft)}>
      {children}
    </TextLink>
  );
}

export default InquiryLink;
