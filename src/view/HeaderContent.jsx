import { Button, Group, Indicator } from "@mantine/core";
import { Link } from "react-router";

export default function HeaderContent() {
  return (
    <>
      <Group justify='center' align='center' h='100%'>
        <Group justify='space-between' w={1000}>
          <Button size='lg' component={Link} to='/'>Home</Button>
          <Button size='lg' component={Link} to='/products'>Products</Button>
          <Indicator size={25} color='green' label={0} withBorder autoContrast>
            <Button size='lg' component={Link} to='/cart' >Cart</Button>
          </Indicator>
        </Group>
      </Group>
    </>
  )
}