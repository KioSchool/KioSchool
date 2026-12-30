import { useSearchParams } from 'react-router-dom';
import { FESTIVAL_PASS_LOCATION, FestivalPassLocation } from '@constants/analytics';
import { FESTIVAL_PASS_CHECKOUT_PARAM, FESTIVAL_PASS_FROM_PARAM } from '@constants/routes';

const parseLocation = (raw: string | null): FestivalPassLocation | null => Object.values(FESTIVAL_PASS_LOCATION).find((value) => value === raw) ?? null;

/** 결제 창이 열렸는지와 어디서 열었는지를 주소가 갖는다. 다른 화면의 버튼도 주소만으로 결제 창을 연다 */
function useFestivalPassCheckout() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setLocation = (location: FestivalPassLocation | null) =>
    setSearchParams(
      (prev) => {
        if (location) prev.set(FESTIVAL_PASS_CHECKOUT_PARAM, location);
        else prev.delete(FESTIVAL_PASS_CHECKOUT_PARAM);
        return prev;
      },
      { replace: true },
    );

  const entryLocation = parseLocation(searchParams.get(FESTIVAL_PASS_FROM_PARAM));

  return {
    checkoutLocation: parseLocation(searchParams.get(FESTIVAL_PASS_CHECKOUT_PARAM)),
    openCheckout: () => setLocation(entryLocation ?? FESTIVAL_PASS_LOCATION.FESTIVAL_PASS_PAGE),
    closeCheckout: () => setLocation(null),
  };
}

export default useFestivalPassCheckout;
