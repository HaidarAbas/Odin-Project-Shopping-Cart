import { Button, Container, Group, Stack, Text } from "@mantine/core";

export default function CartPage() {
  const totalPrice = 0;
  const handleClickClear = () => {};

  return (
    <Container maw="60rem" miw="60rem" data-testid="cart-page">
      <Text mb={10}>Items in your cart are listed below</Text>
      <Group justify="space-between" m="20px 0">
        <Group>
          <Button variant="light">Checkout</Button>
          <Text>{`Total: ${totalPrice}`}</Text>
        </Group>
        <Button variant="filled" color="red" onClick={handleClickClear}>Clear All</Button>
      </Group>
      <Stack gap={0}>
        {
          //to be filled with cart contents
        }
      </Stack>
    </Container>
  )
}