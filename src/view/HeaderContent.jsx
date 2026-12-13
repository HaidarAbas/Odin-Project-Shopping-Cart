import { Button, Group, Indicator } from "@mantine/core";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import * as cartController from "../controller/cartController";
import * as storageController from "../controller/storageController"

export default function HeaderContent({userCart = storageController.getCartFromStorage()}) {
  const [lbl, setLbl] = useState(cartController.getSize(userCart));

  //effect to add listener to listen for changes in session storage then update label
  useEffect(() => {
    const handleStorage = () => {
      setLbl(cartController.getSize(storageController.getCartFromStorage()));
    }

    window.addEventListener('storage', handleStorage);

    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <>
      <Group justify='center' align='center' h='100%'>
        <Group justify='space-between' w={1000}>
          <Button size='lg' component={Link} to='/'>Home</Button>
          <Button size='lg' component={Link} to='/products'>Products</Button>
          <Indicator size={25} color='green' label={lbl} withBorder autoContrast>
            <Button size='lg' component={Link} to='/cart' >Cart</Button>
          </Indicator>
        </Group>
      </Group>
    </>
  )
}