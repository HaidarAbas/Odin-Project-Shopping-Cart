import '@mantine/core/styles.css';

import { Container, MantineProvider } from '@mantine/core';
import { Outlet } from 'react-router';

import FooterContent from './view/FooterContent';
import HeaderContent from './view/HeaderContent';

export default function App() {
  return (
    <MantineProvider>
      <header>
        <HeaderContent />
      </header>
      <main>
        <Container strategy='block' maw={1500}>
          <Outlet />
        </Container>
      </main>
      <footer>
        <FooterContent />
      </footer>
    </MantineProvider>
  )
}