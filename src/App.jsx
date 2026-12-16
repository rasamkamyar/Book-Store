import { useState } from "react";
import Layout from "./components/Layout";
import BookList from "./components/BookList";
import { books } from "./constants/mockData";

function App() {
  const [addedIds, setAddedIds] = useState([]);

  const addedBooks = books.filter((book) => addedIds.includes(book.id));

  const handleAdd = (id) => {
    setAddedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <Layout count={addedIds.length}>
      <BookList
        addedIds={addedIds}
        addedBooks={addedBooks}
        onAdd={handleAdd}
      />
    </Layout>
  );
}

export default App;
