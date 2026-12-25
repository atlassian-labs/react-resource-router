import { useCallback, useContext } from 'react';
import { createHook } from 'react-sweet-state';

import { RouterPresenceContext } from '../router';
import { RouterStore } from '../router-store';
import {
  EntireRouterState,
  AllRouterActions,
  HistoryUpdateType,
} from '../router-store/types';

const createQueryParamHook = createHook<
  EntireRouterState,
  AllRouterActions,
  string | undefined,
  { paramKey: string; hasRouter: boolean }
>(RouterStore, {
  selector: ({ query }, { paramKey, hasRouter }) =>
    hasRouter ? query[paramKey] : undefined,
});

/**
 * Utility hook for accessing URL query params
 */
export const useQueryParam = (
  paramKey: string
): [
  string | undefined,
  (newValue: string | undefined, updateType?: HistoryUpdateType) => void,
] => {
  const hasRouter = useContext(RouterPresenceContext);
  const [paramVal, routerActions] = createQueryParamHook({
    paramKey,
    hasRouter,
  });

  const setQueryParam = useCallback(
    (newValue: string | undefined, updateType?: HistoryUpdateType) => {
      if (hasRouter) {
        routerActions.updateQueryParam({ [paramKey]: newValue }, updateType);
      }
    },
    [hasRouter, paramKey, routerActions]
  );

  return [paramVal, setQueryParam];
};
