import BookCard from "@/components/BookCard";

const books = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
  { id: 2, title: "Atomic Habits", author: "James Clear" },
  { id: 3, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
];

export default function Books() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>📖 Books List</h1>

      {books.map((b) => (
        <BookCard key={b.id} title={b.title} author={b.author} />
      ))}
    </div>
  );
}