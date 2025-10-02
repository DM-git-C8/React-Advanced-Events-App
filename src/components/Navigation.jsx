import { Link } from "react-router-dom";
import { Flex, Button } from "@chakra-ui/react";

export default function Navigation() {
  return (
    <Flex p={4} bg="teal.500" color="white" gap={4}>
      <Button as={Link} to="/" colorScheme="teal" variant="ghost">
        Events
      </Button>
      <Button as={Link} to="/add" colorScheme="teal" variant="ghost">
        Add Event
      </Button>
    </Flex>
  );
}
