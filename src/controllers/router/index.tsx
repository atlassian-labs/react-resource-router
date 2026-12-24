import { createMemoryHistory } from 'history';
import React, { createContext, useMemo } from 'react';

import { RouterContainer } from '../router-store';

import { RouterProps, MemoryRouterProps } from './types';

export const RouterPresenceContext = createContext(false);

export const Router = ({
  basePath,
  children,
  history,
  initialRoute,
  isGlobal = true,
  plugins,
  onPrefetch,
  routes,
}: RouterProps) => {
  return (
    <RouterContainer
      basePath={basePath}
      history={history}
      initialRoute={initialRoute}
      isGlobal={isGlobal}
      onPrefetch={onPrefetch}
      plugins={plugins ?? []}
      routes={routes}
    >
      <RouterPresenceContext.Provider value={true}>
        {children}
      </RouterPresenceContext.Provider>
    </RouterContainer>
  );
};

export function MemoryRouter(props: MemoryRouterProps) {
  const history = useMemo(
    () =>
      createMemoryHistory(
        props.location ? { initialEntries: [props.location] } : {}
      ),
    [props.location]
  );

  return (
    <Router
      {...props}
      history={history}
      isGlobal={false}
      plugins={props?.plugins ?? []}
    />
  );
}
