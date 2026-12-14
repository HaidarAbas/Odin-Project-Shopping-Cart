import { Anchor, Group, Modal, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import footerStyles from './styles/footerStyles.module.css';

export default function FooterContent() {
  return (
    <Group w="100%" h="100%" justify="space-around" align="center">
      <Text>
        Created by&nbsp;
        <Anchor href="https://github.com/HaidarAbas" target="_blank" className={footerStyles.pointer}>
          <i>Haidar Abas</i>
        </Anchor>
      </Text>
      <CreditsModal />
    </Group>
  )
}

function CreditsModal() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Modal opened={opened} onClose={close} title="Credits" centered>
        <Text className={footerStyles.modalText}>
          Designed and created by Haidar Abas
        </Text>
        <Text className={footerStyles.modalText}>
          Built using React and <Anchor href="https://mantine.dev/" target="_blank" className={footerStyles.pointer}>Mantine {'(components library)'}</Anchor>
        </Text>
        <Text className={footerStyles.modalText}>
          Sample product data obtained from <Anchor href="https://fakestoreapi.com/" target="_blank" className={footerStyles.pointer}>Fake Store Api</Anchor>
        </Text>
        <Text>
          SVGs obtained from <Anchor href="https://pictogrammers.com/" target="_blank" className={footerStyles.pointer}>Pictogrammers</Anchor>
        </Text>
      </Modal>

      <Anchor onClick={open} className={footerStyles.pointer}>
        Credits 
      </Anchor>
    </>
  )
}