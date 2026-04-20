import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        height: "100vh",
        padding: "20px",
      }}
    >
      <h1>📚 Library System</h1>

      <Link href="/books">
        <button style={{ padding: "10px", marginTop: "20px" }}>
          View Books
        </button>
      </Link>
    </div>
  );
}