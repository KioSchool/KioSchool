import styled from '@emotion/styled';
import ProductShot from '@components/user/landing/ProductShot';
import tableLayout from '@resources/image/landing/table-layout.webp';
import tableList from '@resources/image/landing/table-list.webp';
import { mobileMediaQuery } from '@styles/globalStyles';

const TABLE_LAYOUT_RATIO = 2460 / 1540;
const TABLE_LIST_RATIO = 1680 / 688;
const TABLE_LAYOUT_MOBILE_CROP = { x: 0.25, y: 0.36, width: 0.31, height: 0.42 };
const TABLE_LIST_MOBILE_CROP = { x: 0, y: 0, width: 0.37, height: 0.64 };

const Container = styled.div`
  position: relative;
`;

const Layout = styled.div`
  width: 740px;
  max-width: 100%;

  ${mobileMediaQuery} {
    width: 100%;
  }
`;

// 목록 카드는 배치 화면 오른쪽 상세 창('사용 종료')을 덮지 않게 왼쪽 아래 빈 배치 캔버스에만 겹친다. 폭이 줄어도 겹치는 비율이 같도록 %로 둔다
const List = styled.div`
  position: relative;
  width: 540px;
  max-width: 73%;
  margin-top: -7%;

  ${mobileMediaQuery} {
    width: 86%;
    max-width: none;
    margin: -36px 0 0 auto;
  }
`;

function TableVisual() {
  return (
    <Container>
      <Layout>
        <ProductShot src={tableLayout} alt="테이블 배치 보기 화면" ratio={TABLE_LAYOUT_RATIO} mobileCrop={TABLE_LAYOUT_MOBILE_CROP} />
      </Layout>
      <List>
        <ProductShot src={tableList} alt="테이블 목록 보기 화면" ratio={TABLE_LIST_RATIO} mobileCrop={TABLE_LIST_MOBILE_CROP} />
      </List>
    </Container>
  );
}

export default TableVisual;
