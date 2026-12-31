import styled from '@emotion/styled';
import { FestivalPassColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const Container = styled.div`
  min-width: 0;
  padding: 16px 8px;
  gap: 2px;
  border-radius: 14px;
  background: ${FestivalPassColor.SURFACE};
  text-align: center;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const Image = styled.img`
  width: 80px;
  height: 80px;
  margin-bottom: 8px;
  border-radius: 12px;
  object-fit: cover;
`;

const Name = styled.span`
  max-width: 100%;
  overflow: hidden;
  font-size: 15px;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Price = styled.strong<{ isAccent: boolean }>`
  color: ${({ isAccent }) => (isAccent ? FestivalPassColor.ACCENT_TEXT : FestivalPassColor.TEXT)};
  font-size: 18px;
`;

const Caption = styled.span`
  color: ${FestivalPassColor.CAPTION};
  font-size: 12px;
  line-height: 1.5;
`;

interface MenuTileProps {
  name: string;
  price: string;
  caption: string;
  isAccent?: boolean;
  imageUrl?: string;
}

function MenuTile({ name, price, caption, isAccent = false, imageUrl }: MenuTileProps) {
  return (
    <Container>
      {imageUrl && <Image src={imageUrl} alt="" />}
      <Name title={name}>{name}</Name>
      <Price isAccent={isAccent}>{price}</Price>
      <Caption>{caption}</Caption>
    </Container>
  );
}

export default MenuTile;
