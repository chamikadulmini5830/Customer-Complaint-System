export default function ComplaintsList() {
  const complaints = [
    { id: 1, subject: "Late Delivery", status: "Pending" },
    { id: 2, subject: "Product Damaged", status: "Resolved" },
  ];

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h2 className="text-3xl font-semibold text-primary mb-6 text-center">All Complaints</h2>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-primary text-white">
            <tr>
              <th className="py-3 px-4">Complaint ID</th>
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map(c => (
              <tr key={c.id} className="border-b hover:bg-gray-100">
                <td className="py-3 px-4">{c.id}</td>
                <td className="py-3 px-4">{c.subject}</td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    c.status === "Resolved"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
