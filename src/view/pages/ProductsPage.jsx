import { Button, Card, Center, Container, Group, Image, Loader, SimpleGrid, Text } from "@mantine/core";
import { useEffect, useState } from "react";

import * as cartController from "../../controller/cartController";
import * as storageController from "../../controller/storageController";
import getAllProducts from "../../utils/fetchProducts";
import productStyles from "../styles/productStyles.module.css";

export default function ProductsPage({userCart = storageController.getCartFromStorage()}) {
  const [cart, setCart] = useState(userCart);
  const [productData, setProductData] = useState(null);

  //effect to fetch sample products on mount
  useEffect(() => {
    getAllProducts()
      .then(data => {
        setProductData(data);
      });
  }, []);

  //effect to sync cart state with cart in storage
  useEffect(() => {
    storageController.setCartInStorage(cart);
    window.dispatchEvent(new Event('storage'));
  }, [cart]);

  return (
    <Container maw="75rem" miw="75rem" data-testid="products-page">
      <Text mb={30} mt={20}>Browse a range of your favorite products below!</Text>
      <SimpleGrid cols={5} spacing="xl" minColWidth="200px">
        {
          productData ? 
            productData.map(p => 
              <ProductCard key={p.id} product={p} cart={cart} setCart={setCart} />
            ) : 
            <Loader className={productStyles.loader} size="xl" data-testid="loading-spinner" />
        }
      </SimpleGrid>
    </Container>
  )
}

export function ProductCard({product, cart, setCart}) {
  const [quantity, setQuantity] = useState(0);
  const price = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(product.price);

  const increment = () => {
    setQuantity(quantity + 1);
  }

  const decrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  }

  const handleAddClick = () => {
    if (quantity <= 0) {
      return;
    }

    setCart(cartController.addToCart({...product, quantity}, cart));
  }

  return (
    <Card shadow="sm" padding={5} radius="sm" withBorder>
      <Card.Section>
        <Image src={product.image} alt={product.title} h={200} fit="scale-down" p="md" />
        <Center>{price}</Center>
        <Center>
          <Text className={productStyles.cardItemName} title={product.title}>{product.title}</Text>
        </Center>
      </Card.Section>
      <Card.Section>
        <Group justify="space-between" bd="1px solid #d0ebff">
          <Button radius={0} w="25%" fw="bolder" fz="2rem" variant="light" onClick={decrement} data-testid="btn-lower-qty">&minus;</Button>
          <Center data-testid="qty-display">{quantity}</Center>
          <Button radius={0} w="25%" fw="bolder" fz="1.4rem" variant="light" onClick={increment} data-testid="btn-raise-qty">&#43;</Button>
        </Group>
        <Button radius={0} fz="lg" variant="light" color="red" fullWidth onClick={handleAddClick}>Add</Button>
      </Card.Section>
    </Card>
  )
}