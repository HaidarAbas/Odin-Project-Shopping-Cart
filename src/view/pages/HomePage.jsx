import { Container, Group, Image, Stack, Text, Title } from "@mantine/core";

import PseudoRandomGenerator from "../../utils/PseudoRandomGenerator";
import homeStyles from "../styles/homeStyles.module.css";

const rndPos = new PseudoRandomGenerator(10, 8);
const rndDel = new PseudoRandomGenerator(9, 8);

export default function HomePage() {
  return (
    <Group justify="space-around" align="center" pos="relative" data-testid="home-page">
      <AboutStack />
      <AnimationStack />
    </Group>
  )
}

function AboutStack() {
  const aboutText = `
    Your one stop shop for all your online shopping desires.
    With our low prices and quality guarantee Drop It! makes 
    shopping a breeze. So take a look at our range and Shop 
    Till You Drop!
  `;

  return (
    <Stack gap={2}>
      <Title order={1}>Drop It!</Title>
      <Text mb={20} size="xl">Shop Till You Drop!</Text>
      <Text w={300}>{aboutText}</Text>
      <Text pos="relative" top="40px">Click The Products Tab to Get See Our Range</Text>
    </Stack>
  )
}

function AnimationStack() {
  return (
    <Stack>
      <FallingAnimationContainer />
      <Image src={'./src/assets/man-at-comp.svg'} w={300} pos="relative" left={10} />
    </Stack>
  )
}

function FallingAnimationContainer() {
  const imgURLs = [
    './src/assets/bed.svg',
    './src/assets/bicycle.svg',
    './src/assets/electric.svg',
    './src/assets/headphones.svg',
    './src/assets/hoodie.svg',
    './src/assets/shirt.svg',
    './src/assets/shopping-bag.svg',
    './src/assets/tablet.svg',
  ];

  return (
    <Container className={homeStyles.animationContainer} >
      {
        imgURLs.map((url) => 
          <FallingImage key={crypto.randomUUID()} src={url} />
        )
      }
    </Container>
  )
}

function FallingImage({src}) {
  const validPos = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90];

  const styles = {
    left: `${validPos[rndPos.getRndNum()]}%`,
    animationDelay: `${rndDel.getRndNum()}s`,
  }

  const handleAnimationIteration = (e) => {
    e.currentTarget.style.left = `${validPos[rndPos.getRndNum()]}%`;
  }

  return (
    <Image className={homeStyles.imgFalling} src={src} style={styles} onAnimationIteration={(e) => handleAnimationIteration(e)} />
  )
}