import {
  Card,
  CardBody,
  Heading,
  Image,
  Text,
  Stack,
  Button,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function EventCard({ event, categories }) {
  const eventCategories = categories.filter((c) =>
    event.categoryIds.includes(c.id)
  );

  return (
    <Card>
      <Image src={event.image} alt={event.title} />
      <CardBody>
        <Stack spacing={3}>
          <Heading size="md">{event.title}</Heading>
          <Text>{event.description}</Text>
          <Text fontSize="sm">
            {new Date(event.startTime).toLocaleString()} –{" "}
            {new Date(event.endTime).toLocaleString()}
          </Text>
          <Text fontSize="sm" color="gray.500">
            Categories: {eventCategories.map((c) => c.name).join(", ")}
          </Text>
          <Button as={Link} to={`/events/${event.id}`} colorScheme="blue">
            View Details
          </Button>
        </Stack>
      </CardBody>
    </Card>
  );
}
