import { Button, Col, Container, Row } from "react-bootstrap";
import Note from "../components/Note";
import useGetNotes from "../hooks/useGetNotes";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { data, isLoading, error, fetchData } = useGetNotes();
  const navigate = useNavigate();

  return (
    <Container>
      <div className="d-flex justify-content-between">
        <h5 className="fw-semibold">All notes</h5>
        <Button onClick={() => navigate("/create_note")}>Create note</Button>
      </div>
      {isLoading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center">{error.message}</p>}
      <Row xs={1} md={2} lg={3} className="g-4 mt-1">
        {data.map((note) => (
          <Col key={note._id}>
            <Note note={note} fetchData={fetchData} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Home;
