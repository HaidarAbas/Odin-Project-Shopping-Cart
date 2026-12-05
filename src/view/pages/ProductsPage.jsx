import { Container, SimpleGrid, Text } from "@mantine/core";

export default function ProductsPage() {
  return (
    <Container maw="75rem" miw="75rem" data-testid="products-page">
      <Text mb={30} mt={20}>Browse a range of your favorite products below!</Text>
      <SimpleGrid cols={5} spacing="xl" minColWidth="200px">
        {
          //to be filled with example products
        }
      </SimpleGrid>
    </Container>
  )
}