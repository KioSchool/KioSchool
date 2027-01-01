import { useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RiArrowDownSLine } from '@remixicon/react';
import CustomCheckbox from '@components/common/checkbox/CustomCheckbox';
import { FESTIVAL_PASS_FEATURE } from '@constants/analytics';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import useClickOutside from '@hooks/common/useClickOutside';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import type { ReportSection } from './reportSections';
import { REPORT_SECTIONS } from './reportSections';

const Container = styled.div`
  position: relative;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const SectionButton = styled.button`
  height: 40px;
  margin-right: 8px;
  padding: 0;
  gap: 4px;
  border: none;
  background: none;
  color: ${FestivalPassColor.TEXT};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
  ${rowFlex({ align: 'center' })}

  &:disabled {
    cursor: default;
  }
`;

const Menu = styled.div`
  position: absolute;
  top: 46px;
  left: 0;
  z-index: 10;
  width: 180px;
  padding: 8px;
  box-sizing: border-box;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 12px;
  background: ${Color.WHITE};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  ${colFlex()}
`;

const Option = styled.div`
  border-radius: 8px;

  label {
    padding: 7px 10px;
  }

  &:hover {
    background: ${FestivalPassColor.SURFACE};
  }
`;

interface SettlementActionsProps {
  sections: ReportSection[];
  isDisabled: boolean;
  onSectionsChange: (sections: ReportSection[]) => void;
  onCopy: () => void;
  onDownload: () => void;
  onPrint: () => void;
}

function SettlementActions({ sections, isDisabled, onSectionsChange, onCopy, onDownload, onPrint }: SettlementActionsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const canExport = !isDisabled && sections.length > 0;

  useClickOutside(containerRef, () => setIsMenuOpen(false));

  const toggleSection = (section: ReportSection) =>
    onSectionsChange(sections.includes(section) ? sections.filter((value) => value !== section) : [...sections, section]);

  return (
    <Container ref={containerRef}>
      <SectionButton type="button" aria-expanded={isMenuOpen} disabled={isDisabled} onClick={() => setIsMenuOpen((prev) => !prev)}>
        포함할 항목
        <RiArrowDownSLine size={18} />
      </SectionButton>
      {isMenuOpen && (
        <Menu>
          {REPORT_SECTIONS.map(({ value, label }) => (
            <Option key={value}>
              <CustomCheckbox label={label} checked={sections.includes(value)} onChange={() => toggleSection(value)} />
            </Option>
          ))}
        </Menu>
      )}
      <PassButton data-pass-feature={FESTIVAL_PASS_FEATURE.SETTLEMENT_EXPORT} variant="plain" width={106} height={40} disabled={!canExport} onClick={onCopy}>
        표 복사하기
      </PassButton>
      <PassButton
        data-pass-feature={FESTIVAL_PASS_FEATURE.SETTLEMENT_EXPORT}
        variant="plain"
        width={106}
        height={40}
        disabled={!canExport}
        onClick={onDownload}
      >
        엑셀로 받기
      </PassButton>
      <PassButton data-pass-feature={FESTIVAL_PASS_FEATURE.SETTLEMENT_EXPORT} variant="plain" width={106} height={40} disabled={!canExport} onClick={onPrint}>
        PDF로 받기
      </PassButton>
    </Container>
  );
}

export default SettlementActions;
