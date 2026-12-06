import '@mantine/core/styles.css';

import { Container, MantineProvider } from '@mantine/core';
import { Outlet } from 'react-router';

import FooterContent from './view/FooterContent';
import HeaderContent from './view/HeaderContent';
import appStyles from './view/styles/appStyles.module.css';

export default function App() {
  return (
    <MantineProvider>
      <header className={appStyles.header}>
        <HeaderContent />
      </header>
      <main className={appStyles.main}>
        <Container strategy='block' maw={1500}>
          <Outlet />
        </Container>
      </main>
      <footer className={appStyles.footer}>
        <FooterContent />
      </footer>
    </MantineProvider>
  )
}