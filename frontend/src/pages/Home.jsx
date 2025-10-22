export default function Home() {
  return (
    <section className="flex flex-col items-center text-center mt-16">
      <h1 className="text-5xl font-extrabold text-primary mb-4">
        Welcome to Customer Complaint System
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mb-8">
        Submit your complaints easily and track their resolution status in one place.
      </p>
      <a
        href="/submit"
        className="bg-primary text-white px-6 py-3 rounded-lg shadow hover:bg-accent transition"
      >
        Submit a Complaint
      </a>
    </section>
  );
}
