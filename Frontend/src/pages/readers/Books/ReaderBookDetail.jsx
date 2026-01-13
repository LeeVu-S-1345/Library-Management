import "./ReaderBookDetail.css";

function ReaderBookDetail() {
  return (
    <div className="book-detail">
      <h2>Book Details</h2>

      <div className="detail-card">
        <p><strong>Title:</strong> Clean Code</p>
        <p><strong>Category:</strong> IT</p>
        <p><strong>Total copies:</strong> 5</p>
        <p><strong>Available:</strong> 3</p>
        <p><strong>Room:</strong> A1</p>

        <button disabled>Borrow</button>
      </div>
    </div>
  );
}

export default ReaderBookDetail;