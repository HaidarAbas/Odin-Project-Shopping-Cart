import { Group, Stack, Text, Title } from "@mantine/core";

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
      <Text pos="relative" top="200px">Click The Products Tab to Get See Our Range</Text>
    </Stack>
  )
}

function AnimationStack() {
  return (
    <Stack>
      <Image src={'./src/assets/man-at-comp.svg'} w={300} pos="relative" left={10} />
    </Stack>
  )
}