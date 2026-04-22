import { useState, type FC } from "react";
import { Alert, Button, Modal } from "react-bootstrap";
import { FaTrash } from "react-icons/fa6";
import useDeleteNote from "../hooks/useDeleteNote";

interface IDeleteProps {
  id: string;
  fetchData: () => void;
}

const DeleteButton: FC<IDeleteProps> = ({ id, fetchData }) => {
  const { isLoading, error, deleteNote } = useDeleteNote();

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const deleteNoteHandler = async () => {
    await deleteNote(id);
    if (!error) {
      fetchData();
      handleClose();
    }
  };

  return (
    <>
      <Button variant="danger" size="sm" onClick={handleShow}>
        <FaTrash />
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        {error && <Alert>{error.message}</Alert>}
        <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isLoading}
          >
            Close
          </Button>
          <Button
            variant="primary"
            onClick={deleteNoteHandler}
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default DeleteButton;
