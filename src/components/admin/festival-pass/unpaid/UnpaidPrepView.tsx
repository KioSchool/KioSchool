import type { BenchmarkAvailabilityGroup } from '@@types/festivalPass';
import type { Workspace } from '@@types/index';
import ExampleArea from '@components/admin/festival-pass/example/ExampleArea';
import ViewPlaceholder from '@components/admin/festival-pass/common/ViewPlaceholder';
import ViewStack from '@components/admin/festival-pass/layout/ViewStack';
import useFestivalPassFetch from '@hooks/admin/useFestivalPassFetch';
import UnpaidHeroSwitch from './UnpaidHeroSwitch';
import { getBeforeFestivalStory } from './heroStory';
import { BEFORE_FESTIVAL_STEPS } from './infoTileData';
import type { UnpaidOffer } from './unpaidOffer';

interface UnpaidPrepViewProps {
  workspace: Workspace;
  unpaidOffer: UnpaidOffer;
}

function UnpaidPrepView({ workspace, unpaidOffer }: UnpaidPrepViewProps) {
  const { id: workspaceId, tableCount } = workspace;
  const availability = useFestivalPassFetch<{ groups: BenchmarkAvailabilityGroup[] }>('/benchmarks/availability', { workspaceId });

  if (!availability.data) return <ViewPlaceholder hasError={availability.hasError} onRetry={availability.refetch} />;

  return (
    <ViewStack>
      <UnpaidHeroSwitch
        story={getBeforeFestivalStory(tableCount, availability.data.groups)}
        dayWord=""
        infoSteps={BEFORE_FESTIVAL_STEPS}
        unpaidOffer={unpaidOffer}
      />
      <ExampleArea variant="before" workspaceId={workspaceId} tableCount={tableCount} expiresOn={unpaidOffer.expiresOn} />
    </ViewStack>
  );
}

export default UnpaidPrepView;
