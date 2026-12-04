import { MantineProvider } from '@mantine/core';
import { render as testingRender } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

//Mantine wrapper
export function M_Render(ui) {
  return testingRender(<>{ui}</>, {
    wrapper: ({ children }) => (
      <MantineProvider env='test' >{children}</MantineProvider>
    ),
  });
}

//react router wrapper
export function R_Render(ui, { route = '/' } = {}) {
  return testingRender(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);
}

//Mantine + router wrapper
export function MR_Render(ui, { route = '/' } = {}) {
  return testingRender(<>{ui}</>, {
    wrapper: ({ children }) => (
      <MemoryRouter initialEntries={[route]}>
        <MantineProvider env='test' >
          {children}
        </MantineProvider>
      </MemoryRouter>
    ),
  });
}