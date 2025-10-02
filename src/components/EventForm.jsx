import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
} from "@chakra-ui/react";

export default function EventForm({
  categories = [],
  initialData = {},
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    image: initialData.image || "",
    location: initialData.location || "",
    startTime: initialData.startTime ? initialData.startTime.slice(0, 16) : "",
    endTime: initialData.endTime ? initialData.endTime.slice(0, 16) : "",
    categoryIds: initialData.categoryIds || [],
    createdBy: initialData.createdBy || 1, // default user
  });
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "categoryIds") {
      setForm({
        ...form,
        categoryIds: Array.from(e.target.selectedOptions, (opt) =>
          Number(opt.value)
        ),
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (onSave) {
      onSave(form);
    } else {
      // Default: create new event
      fetch("http://localhost:3001/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => navigate("/"));
    }
  }

  return (
    <Box as="form" onSubmit={handleSubmit} p={6}>
      <FormControl mb={4}>
        <FormLabel>Title</FormLabel>
        <Input name="title" value={form.title} onChange={handleChange} />
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>Description</FormLabel>
        <Textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>Image URL</FormLabel>
        <Input name="image" value={form.image} onChange={handleChange} />
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>Location</FormLabel>
        <Input name="location" value={form.location} onChange={handleChange} />
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>Start Time</FormLabel>
        <Input
          type="datetime-local"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
        />
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>End Time</FormLabel>
        <Input
          type="datetime-local"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
        />
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>Categories</FormLabel>
        <Select
          name="categoryIds"
          multiple
          value={form.categoryIds}
          onChange={handleChange}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
      </FormControl>

      <Button type="submit" colorScheme="teal" mr={2}>
        Save
      </Button>
      {onCancel && <Button onClick={onCancel}>Cancel</Button>}
    </Box>
  );
}
