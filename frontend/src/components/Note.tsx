import type { FC } from "react";
import type { Note as NoteModel } from "../models/Note";
import { Card } from "react-bootstrap";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import DeleteButton from "./DeleteButton";

interface NoteProps {
  note: NoteModel;
  fetchData: () => void;
}

const Note: FC<NoteProps> = ({ note, fetchData }) => {
  const { title, text, createdAt, updatedAt } = note;

  const navigate = useNavigate();

  return (
    <Card
      style={{ maxHeight: "200px", minHeight: "200px" }}
      onClick={() => navigate("/update_note/" + note._id)}
    >
      <Card.Header>{title}</Card.Header>
      <Card.Body>
        <Card.Text>{text}</Card.Text>
      </Card.Body>
      <Card.Footer>
        {updatedAt > createdAt
          ? "Updated: " + moment(updatedAt).fromNow()
          : "Created: " + moment(createdAt).fromNow()}
        <div onClick={(e) => e.stopPropagation()} className="float-end">
          <DeleteButton id={note._id} fetchData={fetchData} />
        </div>
      </Card.Footer>
    </Card>
  );
};

export default Note;
