import { CSVLink } from "react-csv";

const ExportButton = ({
  tickets,
}) => {

  // CSV headers
  const headers = [
    {
      label: "Subject",
      key: "subject",
    },
    {
      label: "Description",
      key: "description",
    },
    {
      label: "Customer Email",
      key: "customerEmail",
    },
    {
      label: "Priority",
      key: "priority",
    },
    {
      label: "Status",
      key: "status",
    },
    {
      label: "Age Minutes",
      key: "ageMinutes",
    },
    {
      label: "SLA Breached",
      key: "slaBreached",
    },
  ];

  return (
    <CSVLink
      data={tickets}
      headers={headers}
      filename="deskflow-tickets.csv"
      className="bg-cyan-600 hover:bg-cyan-700 px-4 py-3 rounded-xl font-semibold transition-all duration-200"
    >
      Export CSV
    </CSVLink>
  );
};

export default ExportButton;