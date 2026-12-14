import { Button, Card, Container, EmptyState, Group, Image, Modal, Stack, Text } from "@mantine/core";
import { useEffect, useState } from "react";

import * as cartController from "../../controller/cartController";
import * as storageController from "../../controller/storageController";
import cartStyles from "../styles/cartStyles.module.css"
import { useDisclosure } from "@mantine/hooks";

export default function CartPage({userCart = storageController.getCartFromStorage()}) {
  const [cart, setCart] = useState(userCart);
  const cartArr = JSON.parse(cart);
  const totalPrice = cartController.getTotalPrice(cart);

  //effect to sync cart state with cart in storage
  useEffect(() => {
    storageController.setCartInStorage(cart);
    window.dispatchEvent(new Event('storage'));
  }, [cart]);

  const handleClickClear = () => {
    setCart('[]');
  };

  return (
    <Container maw="60rem" miw="60rem" data-testid="cart-page">
      <Text mb={10}>Items in your cart are listed below</Text>
      <Group justify="space-between" m="20px 0">
        <Group>
          <Checkout emptyCart={cartArr.length <= 0} totalPrice={totalPrice} />
          <Text data-testid="cart-total-price">{`Total: ${totalPrice}`}</Text>
        </Group>
        <Button variant="filled" color="red" data-testid="btn-cart-clear" onClick={handleClickClear}>Clear All</Button>
      </Group>
      <Stack gap={0}>
        {
          cartArr.length > 0 ? 
            cartArr.map(p => 
              <CartCard key={p.id} product={p} cart={cart} setCart={setCart} />
            ) : 
            <EmptyCartState />
        }
      </Stack>
    </Container>
  )
}

function CartCard({product, cart, setCart}) {
  
  const handleClickAdd = () => {
    setCart(cartController.addToCartSingle(product, cart));
  }

  const handleClickMinus = () => {
    setCart(cartController.removeFromCartSingle(product, cart));
  }

  const handleClickRemove = () => {
    setCart(cartController.removeFromCart(product.id, cart));
  }

  return (
    <Card className={cartStyles.cartCard} orientation="horizontal" padding="sm" h={60} w="inherit" radius={0} withBorder>
      <Card.Section className={cartStyles.cartCardSection1} pl="sm" inheritPadding>
        <Group h="100%">
          {product.title}
        </Group>
      </Card.Section>
      <Card.Section className={cartStyles.cartCardSection2} pl="sm" inheritPadding>
        <Group h="100%">
          <Text c="dimmed">QTY:</Text>
          <Text miw="2em" data-testid="cart-item-qty">{product.quantity}</Text>
        </Group>
      </Card.Section>
      <Card.Section className={cartStyles.cartCardSection3}>
        <Button.Group w={173}>
          <Button h={58} fullWidth fz="xl" radius={0} variant="light" data-testid="btn-cart-add" onClick={handleClickAdd}>&#43;</Button>
          <Button h={58} fullWidth fz="xl" radius={0} variant="light" data-testid="btn-cart-minus" onClick={handleClickMinus}>&minus;</Button>
          <Button h={58} fullWidth fz="md" radius={0} variant="light" color="red" data-testid="btn-cart-remove" onClick={handleClickRemove}>X</Button>
        </Button.Group>
      </Card.Section>
    </Card>
  )
}

function EmptyCartState() {
  const icon = <Image src='./src/assets/cart-outline.svg' h={60}/>;

  return (
    <EmptyState title="Your Cart is Empty" icon={icon} mt={80} size="xl" data-testid="cart-empty-state">
      <EmptyState.Description>
        Your shopping cart is empty! Click on the <b>Products</b> tab above to browse our range!
      </EmptyState.Description>
    </EmptyState>
  )
}

function Checkout({emptyCart, totalPrice}) {
  const [opened, { open, close }] = useDisclosure(false);

  const handleClick = () => {
    if (emptyCart) {
      return;
    }

    open();
  }

  return (
    <>
      <Modal opened={opened} onClose={close} title="Checkout" centered>
        <Text mb={20}>
          &#127881;&#127881;&#127881;&#127881;Thank you for shopping with us!&#127881;&#127881;&#127881;&#127881;
        </Text>
        <Text>
          Your total comes to: {totalPrice}
        </Text>
      </Modal>

      <Button variant="light" onClick={handleClick}>
        Checkout
      </Button>
    </>
  )
}