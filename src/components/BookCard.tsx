type Props = {
  title: string;
  author: string;
};

export default function BookCard({ title, author }: Props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginTop: "10px",
        borderRadius: "5px",
      }}
    >
      <h3>📘 {title}</h3>
      <p>✍ Author: {author}</p>
    </div>
  );
}