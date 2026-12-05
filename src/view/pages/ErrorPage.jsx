import { Button, Center, EmptyState, MantineProvider } from "@mantine/core";
import { Link } from "react-router";

export default function ErrorPage() {
  const icon = null; //to be replaced with <Image /> component

  return (
    <MantineProvider>
      <Center h="80vh" w="100%" data-testid="error-page">
        <EmptyState title="Page not found" icon={icon} size="xl">
          <EmptyState.Description>
            Oops! This page doesn't exist. Click the button below to navigate back to the front page.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button variant="light" color="blue" component={Link} to='/'>Home</Button>
          </EmptyState.Actions>
        </EmptyState>
      </Center>
    </MantineProvider>
  )
}