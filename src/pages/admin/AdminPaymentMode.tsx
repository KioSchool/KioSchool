import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import { match } from 'ts-pattern';
import { toast } from 'react-toastify';
import AppContainer from '@components/common/container/AppContainer';
import PayPreviewPanel from '@components/admin/account/preview/PayPreviewPanel';
import PaymentModeOptionCard from '@components/admin/payment/PaymentModeOptionCard';
import PostpaidPreviewPanel from '@components/admin/payment/PostpaidPreviewPanel';
import PaymentAccountSummary from '@components/admin/payment/PaymentAccountSummary';
import PaymentModeSaveNotice from '@components/admin/payment/PaymentModeSaveNotice';
import OnboardingStepHint from '@components/admin/workspace/onboarding/OnboardingStepHint';
import { ONBOARDING_STEP } from '@components/admin/workspace/onboarding/onboardingData';
import useAdminUser from '@hooks/admin/useAdminUser';
import useAdminWorkspace from '@hooks/admin/useAdminWorkspace';
import useOnboardingProgress from '@hooks/admin/useOnboardingProgress';
import useConfirm from '@hooks/useConfirm';
import { adminTablesAtom, adminUserAtom, adminWorkspaceAtom } from '@jotai/admin/atoms';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import { isOnboardingActive, isOnboardingStepCompleted } from '@utils/onboarding';
import { getAdminWorkspacePath } from '@constants/routes';

const Content = styled.div`
  width: 95%;
  gap: 36px;
  ${colFlex({ align: 'stretch' })}
`;

const Section = styled.section`
  gap: 12px;
  ${colFlex({ align: 'stretch' })}
`;

const SectionHead = styled.div`
  gap: 4px;
  ${colFlex({ align: 'start' })}
`;

const Label = styled.h2`
  margin: 0;
  color: ${Color.TEXT_DEFAULT};
  font-size: 16px;
  font-weight: 700;
`;

const HintText = styled.span`
  font-size: 13px;
  color: ${Color.GREY};
`;

const Options = styled.div`
  gap: 16px;
  ${rowFlex({ align: 'stretch' })}
`;

const PREPAID_LABEL = '선불';
const POSTPAID_LABEL = '후불';

const getToPrepaidDescription = (inUseTableCount: number) => {
  if (inUseTableCount === 0) return '새 주문부터 송금을 받아요.';
  return `사용 중인 테이블 ${inUseTableCount}개는 나갈 때 계산서로 받고, 새 주문부터 송금을 받아요.`;
};

const getSwitchConfirmText = (toPostpaid: boolean, inUseTableCount: number) => {
  if (toPostpaid) {
    return {
      title: '후불로 바꿀까요?',
      description: '새 주문부터 송금 없이 받아요. 이미 송금한 주문은 계산서에 안 들어가요.',
      okText: '후불로 바꾸기',
      cancelText: '취소',
    };
  }

  return {
    title: '선불로 바꿀까요?',
    description: getToPrepaidDescription(inUseTableCount),
    okText: '선불로 바꾸기',
    cancelText: '취소',
  };
};

function AdminPaymentMode() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const { fetchAdminUser } = useAdminUser();
  const { fetchWorkspace, fetchWorkspaceTables, updateWorkspacePostpaidSetting } = useAdminWorkspace();
  const workspace = useAtomValue(adminWorkspaceAtom);
  const tables = useAtomValue(adminTablesAtom);
  const account = useAtomValue(adminUserAtom).account;
  const navigate = useNavigate();
  const { progress, markPaymentSaved } = useOnboardingProgress();
  const savedPostpaid = Boolean(workspace.workspaceSetting?.usePostpaid);
  const [pickedPostpaid, setPickedPostpaid] = useState<boolean | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const isChoosingForOnboarding = isOnboardingActive(workspace, progress) && !isOnboardingStepCompleted(workspace, ONBOARDING_STEP.PAYMENT, progress, tables);
  const usePostpaid = pickedPostpaid ?? savedPostpaid;
  const isChanged = match(isChoosingForOnboarding)
    .with(true, () => pickedPostpaid !== null)
    .otherwise(() => usePostpaid !== savedPostpaid);
  const isPrepaidSelected = match(isChoosingForOnboarding)
    .with(true, () => pickedPostpaid === false)
    .otherwise(() => !usePostpaid);
  const isPostpaidSelected = match(isChoosingForOnboarding)
    .with(true, () => pickedPostpaid === true)
    .otherwise(() => usePostpaid);
  const inUseTableCount = tables.filter((table) => table.orderSession).length;

  const { ConfirmModal: SwitchConfirmModal, confirm: confirmSwitch } = useConfirm(getSwitchConfirmText(usePostpaid, inUseTableCount));

  useEffect(() => {
    fetchAdminUser();
    fetchWorkspace(workspaceId).catch(() => undefined);
    fetchWorkspaceTables(workspaceId).catch(() => undefined);
  }, []);

  const completeOnboardingChoice = () => {
    markPaymentSaved();
    toast.success('계산 방식을 저장했어요');
    navigate(getAdminWorkspacePath(workspace.id));
  };

  const handleSaveForOnboarding = () => {
    if (usePostpaid === savedPostpaid) {
      completeOnboardingChoice();
      return;
    }

    setIsSaving(true);
    updateWorkspacePostpaidSetting(Number(workspaceId), usePostpaid)
      .then(completeOnboardingChoice)
      .catch((error) => notifyActionFailure(error, '계산 방식을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.'))
      .finally(() => setIsSaving(false));
  };

  const handleSave = async () => {
    if (!isChanged || isSaving) return;

    if (isChoosingForOnboarding) {
      handleSaveForOnboarding();
      return;
    }

    const confirmed = await confirmSwitch();
    if (!confirmed) return;

    setIsSaving(true);
    updateWorkspacePostpaidSetting(Number(workspaceId), usePostpaid)
      .then(() => {
        setPickedPostpaid(null);
        // 온보딩을 미뤄 둔 채 바꿔도 이어서 할 때 계산 방식 단계가 끝난 것으로 보이게 남긴다
        if (workspace.isOnboarding) markPaymentSaved();
        toast.success('계산 방식을 저장했어요');
      })
      .catch((error) => notifyActionFailure(error, '계산 방식을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.'))
      .finally(() => setIsSaving(false));
  };

  return (
    <AppContainer useFlex={colFlex({ justify: 'center' })} customWidth={'1000px'}>
      <Content>
        {isChoosingForOnboarding && <OnboardingStepHint step={ONBOARDING_STEP.PAYMENT} />}
        <Section>
          <SectionHead>
            <Label>계산 방식</Label>
            <HintText>손님이 언제 돈을 보내는지 정해요. 바꾸면 그 뒤에 들어오는 주문부터 적용돼요.</HintText>
          </SectionHead>
          <Options role="radiogroup" aria-label="계산 방식">
            <PaymentModeOptionCard
              kind={PREPAID_LABEL}
              title="주문할 때 송금"
              description="손님이 주문하면서 바로 송금해요. 입금을 확인한 뒤 주문을 받아요."
              selected={isPrepaidSelected}
              isCurrent={!isChoosingForOnboarding && !savedPostpaid}
              onSelect={() => setPickedPostpaid(false)}
            />
            <PaymentModeOptionCard
              kind={POSTPAID_LABEL}
              title="나갈 때 한 번에 계산"
              description="손님은 송금 없이 주문해요. 나갈 때 계산서를 보고 한 번에 받아요."
              selected={isPostpaidSelected}
              isCurrent={!isChoosingForOnboarding && savedPostpaid}
              onSelect={() => setPickedPostpaid(true)}
            />
          </Options>
          {isChanged && (
            <PaymentModeSaveNotice
              modeLabel={usePostpaid ? POSTPAID_LABEL : PREPAID_LABEL}
              isSaving={isSaving}
              onRevert={() => setPickedPostpaid(null)}
              onSave={handleSave}
              highlightSave={isChoosingForOnboarding}
            />
          )}
        </Section>
        <Section>
          <SectionHead>
            <Label>손님에게 보이는 화면</Label>
            {usePostpaid && <HintText>계산서의 QR을 찍으면 금액이 채워진 송금 화면이 열려요.</HintText>}
            {!usePostpaid && <HintText>주문할 때 송금 화면을 거쳐요.</HintText>}
          </SectionHead>
          {usePostpaid && <PostpaidPreviewPanel account={account} />}
          {!usePostpaid && <PayPreviewPanel account={account} />}
        </Section>
        <Section>
          <SectionHead>
            <Label>받는 계좌</Label>
            <HintText>선불 송금 화면과 계산서 QR에 같은 계좌가 쓰여요.</HintText>
          </SectionHead>
          <PaymentAccountSummary account={account} />
        </Section>
      </Content>
      <SwitchConfirmModal />
    </AppContainer>
  );
}

export default AdminPaymentMode;
