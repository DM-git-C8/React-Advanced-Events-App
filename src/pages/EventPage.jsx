import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Heading,
  Image,
  Stack,
  Text,
  Avatar,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useDisclosure,
} from "@chakra-ui/react";
import EventForm from "../components/EventForm";

export default function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [categories, setCategories] = useState([]);
  const [creator, setCreator] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const toast = useToast();
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = useState();

  useEffect(() => {
    async function fetchData() {
      const [eventRes, catRes] = await Promise.all([
        fetch(`http://localhost:3001/events/${id}`),
        fetch("http://localhost:3001/categories"),
      ]);
      const eventData = await eventRes.json();
      setEvent(eventData);
      setCategories(await catRes.json());

      if (eventData.createdBy) {
        const userRes = await fetch(
          `http://localhost:3001/users/${eventData.createdBy}`
        );
        setCreator(await userRes.json());
      }
    }
    fetchData();
  }, [id]);

  function handleSave(updatedEvent) {
    fetch(`http://localhost:3001/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedEvent),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update failed");
        return res.json();
      })
      .then((data) => {
        setEvent(data);
        setIsEditing(false);
        toast({ title: "Event updated", status: "success" });
      })
      .catch((err) =>
        toast({ title: "Error", description: err.message, status: "error" })
      );
  }

  function handleDelete() {
    fetch(`http://localhost:3001/events/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Delete failed");
        toast({ title: "Event deleted", status: "success" });
        navigate("/");
      })
      .catch((err) =>
        toast({ title: "Error", description: err.message, status: "error" })
      );
  }

  if (!event) return <Text p={6}>Loading...</Text>;
  const eventCategories = categories.filter((c) =>
    event.categoryIds.includes(c.id)
  );

  return (
    <Box p={6}>
      {isEditing ? (
        <EventForm
          categories={categories}
          initialData={event}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          <Heading mb={4}>{event.title}</Heading>
          <Image
            src={event.image}
            alt={event.title}
            borderRadius="md"
            maxH="300px"
            mb={4}
          />
          <Text mb={2}>{event.description}</Text>
          <Text fontSize="sm" mb={2}>
            {new Date(event.startTime).toLocaleString()} –{" "}
            {new Date(event.endTime).toLocaleString()}
          </Text>
          <Text fontSize="sm" mb={4} color="gray.600">
            Categories: {eventCategories.map((c) => c.name).join(", ")}
          </Text>

          {creator && (
            <Stack direction="row" align="center" mb={6}>
              <Avatar src={creator.image} name={creator.name} />
              <Text>Created by {creator.name}</Text>
            </Stack>
          )}

          <Stack direction="row" spacing={4}>
            <Button colorScheme="yellow" onClick={() => setIsEditing(true)}>
              Edit
            </Button>
            <Button colorScheme="red" onClick={onOpen}>
              Delete
            </Button>
          </Stack>

          <AlertDialog
            isOpen={isOpen}
            leastDestructiveRef={cancelRef}
            onClose={onClose}
          >
            <AlertDialogOverlay>
              <AlertDialogContent>
                <AlertDialogHeader fontSize="lg" fontWeight="bold">
                  Delete Event
                </AlertDialogHeader>
                <AlertDialogBody>
                  Are you sure? This action cannot be undone.
                </AlertDialogBody>
                <AlertDialogFooter>
                  <Button ref={cancelRef} onClick={onClose}>
                    Cancel
                  </Button>
                  <Button colorScheme="red" onClick={handleDelete} ml={3}>
                    Delete
                  </Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialogOverlay>
          </AlertDialog>
        </>
      )}
    </Box>
  );
}
