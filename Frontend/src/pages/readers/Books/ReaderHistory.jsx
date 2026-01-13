import "./ReaderHistory.css";
import ReaderLayout from "../../../layout/readers/ReaderLayout";
import { useEffect, useState } from "react";
import api from "../../../lib/axiosReader";
import { useAuth } from "../../../context/AuthContext";

function ReaderHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        if(auth.user){
          const books = await api.get(`/api/books/history`);
          if (!books) {
            throw new Error("Failed to fetch borrow history");
          }
          setHistory(books.data);
        }
      } catch (error) {
        console.error("History error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <ReaderLayout>
      <h2 className="page-title">Borrow History</h2>

      <div className="history-card">
        {loading ? (
          <p>Loading history...</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Author</th>
                <th>Borrowed Date</th>
                <th>Returned Date</th>
                <th>Fine</th>
              </tr>
            </thead>

            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan="5">No borrow history found 📚</td>
                </tr>
              ) : (
                history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.author}</td>
                    <td>
                      {new Date(item.borrow_date).toLocaleDateString()}
                    </td>
                    <td>
                      {new Date(item.returned_date).toLocaleDateString()}
                    </td>
                    <td
                      className={
                        item.fine > 0 ? "fine-paid" : "fine-none"
                      }
                    >
                      ${item.fine}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </ReaderLayout>
  );
}

export default ReaderHistory;
