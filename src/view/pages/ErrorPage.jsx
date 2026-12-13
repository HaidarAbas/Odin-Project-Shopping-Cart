import { Button, Center, EmptyState, Image, MantineProvider } from "@mantine/core";
import { Link } from "react-router";

export default function ErrorPage() {
  const icon = <Image src={'./src/assets/magnify.svg'} h={80}/>

  return (
    <MantineProvider>
      <Center h="80vh" w="100%" data-testid="error-page">
        <EmptyState title="Page not found" icon={icon} size="xl">
          <EmptyState.Description>
            Oops! This page doesn't exist. Click the button below to navigate back to the front page.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button variant="light" color="blue" size="md" component={Link} to='/'>Home</Button>
          </EmptyState.Actions>
        </EmptyState>
      </Center>
    </MantineProvider>
  )
}