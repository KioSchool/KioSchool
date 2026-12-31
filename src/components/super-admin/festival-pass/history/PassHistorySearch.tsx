import { FormEvent, useState } from 'react';
import styled from '@emotion/styled';
import { RiSearchLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';

const Form = styled.form`
  width: 280px;
  height: 41px;
  box-sizing: border-box;
  padding: 0 6px 0 14px;
  border: 1px solid ${Color.HEAVY_GREY};
  border-radius: 8px;
  background: ${Color.WHITE};
  ${rowFlex({ align: 'center' })}

  &:focus-within {
    border-color: ${Color.KIO_ORANGE};
  }

  ${mobileMediaQuery} {
    width: 100%;
    height: 46px;
  }
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  background: none;
  color: ${Color.TEXT_STRONG};
  font-size: 14px;

  &:focus {
    outline: none;
  }

  &::placeholder {
    color: ${Color.TEXT_HINT};
  }

  ${mobileMediaQuery} {
    font-size: 16px;
  }
`;

const SearchButton = styled.button`
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  background: none;
  color: ${Color.TEXT_SUBTLE};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

interface PassHistorySearchProps {
  keyword: string;
  onSearch: (keyword: string) => void;
}

function PassHistorySearch({ keyword, onSearch }: PassHistorySearchProps) {
  const [draft, setDraft] = useState(keyword);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(draft.trim());
  };

  return (
    <Form role="search" onSubmit={handleSubmit}>
      <Input
        type="search"
        aria-label="지난 기록 찾기"
        placeholder="주점 이름, ID, 입금한 이름"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      <SearchButton type="submit" aria-label="찾기">
        <RiSearchLine size={18} />
      </SearchButton>
    </Form>
  );
}

export default PassHistorySearch;
