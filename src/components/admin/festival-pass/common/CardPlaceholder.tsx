import CardMessage from './CardMessage';
import SectionCard from './SectionCard';

interface CardPlaceholderProps {
  title: string;
  hasError: boolean;
  onRetry: () => void;
}

function CardPlaceholder({ title, hasError, onRetry }: CardPlaceholderProps) {
  return (
    <SectionCard title={title}>
      {hasError ? <CardMessage onRetry={onRetry}>기록을 불러오지 못했어요.</CardMessage> : <CardMessage>기록을 불러오고 있어요.</CardMessage>}
    </SectionCard>
  );
}

export default CardPlaceholder;
