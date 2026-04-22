import {
  useState,
  type ChangeEvent,
  type FC,
  type SubmitEventHandler,
} from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import useCreateNote, { type NoteInput } from "../hooks/useCreateNote";

const CreateNote: FC = () => {
  const navigate = useNavigate();
  const [newNote, setNewNote] = useState<NoteInput>({ title: "", text: "" });
  const { createNote, isLoading, error } = useCreateNote();

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNewNote({ ...newNote, [id]: value });
  };

  const submitHandler: SubmitEventHandler = async (e) => {
    e.preventDefault();
    const success = await createNote(newNote);
    if (success) navigate("/");
  };

  return (
    <Container>
      <div className="d-flex justify-content-between mb-3">
        <h5 className="fw-semibold">Create note</h5>
        <Button
          onClick={() => navigate(-1)}
          disabled={isLoading}
          variant="danger"
        >
          Back
        </Button>
      </div>
      {error && <Alert variant="danger">{error.message}</Alert>}
      <Form onSubmit={submitHandler}>
        <Form.Group>
          <Form.Label>Title</Form.Label>
          <Form.Control
            placeholder="Enter a title"
            disabled={isLoading}
            onChange={changeHandler}
            id="title"
            value={newNote.title}
          />
        </Form.Group>
        <Form.Group>
          <Form.Label>Text</Form.Label>
          <Form.Control
            placeholder="Enter a text"
            disabled={isLoading}
            onChange={changeHandler}
            id="text"
            value={newNote.text}
          />
        </Form.Group>
        <Button type="submit" className="mt-3 float-end" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </Form>
    </Container>
  );
};

export default CreateNote;
