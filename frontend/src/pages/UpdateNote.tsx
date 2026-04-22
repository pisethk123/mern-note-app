import { useNavigate, useParams } from "react-router-dom";
import useUpdateNote, { type IUpdateNote } from "../hooks/useUpdateNote";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type SubmitEventHandler,
} from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";
import useGetNote from "../hooks/useGetNote";

const UpdateNote = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState<IUpdateNote>({ title: "", text: "" });
  const { updateNote, isLoading, error } = useUpdateNote();
  const { data } = useGetNote(id);

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNote({ ...note, [id]: value });
  };

  const submitHandler: SubmitEventHandler = async (e) => {
    e.preventDefault();
    if (!id) return;
    const success = await updateNote(id, note);
    if (success) navigate("/");
  };

  useEffect(() => {
    if (data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNote({ title: data.title, text: data.text });
    }
  }, [data]);

  return (
    <Container>
      <div className="d-flex justify-content-between mb-3">
        <h5 className="fw-semibold">Update note</h5>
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
            value={note.title}
          />
        </Form.Group>
        <Form.Group>
          <Form.Label>Text</Form.Label>
          <Form.Control
            placeholder="Enter a text"
            disabled={isLoading}
            onChange={changeHandler}
            id="text"
            value={note.text}
          />
        </Form.Group>
        <Button type="submit" className="mt-3 float-end" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </Form>
    </Container>
  );
};

export default UpdateNote;
