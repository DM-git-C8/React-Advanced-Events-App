import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Button,
  Heading,
  Input,
  Select,
  SimpleGrid,
} from "@chakra-ui/react";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/events")
      .then((res) => res.json())
      .then(setEvents);
    fetch("http://localhost:3001/categories")
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter = filter
      ? event.categoryIds.includes(Number(filter))
      : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <Box p={6}>
      <Heading mb={4}>Events</Heading>

      <Box display="flex" gap={4} mb={6} flexWrap="wrap">
        <Input
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          maxW="200px"
        />
        <Select
          placeholder="Filter by category"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          maxW="200px"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </Select>
        <Button as={Link} to="/add" colorScheme="teal">
          Add Event
        </Button>
      </Box>

      <SimpleGrid columns={[1, 2, 3]} spacing={6}>
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} categories={categories} />
        ))}
      </SimpleGrid>
    </Box>
  );
}
