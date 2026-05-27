import { useState } from "react";

const CreateTicketForm = ({
  onCreate,
}) => {

  const [formData, setFormData] =
    useState({
      subject: "",
      description: "",
      customerEmail: "",
      priority: "low",
    });

  const [errors, setErrors] = useState({});

  // Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.subject.trim()) {
      newErrors.subject =
        "Subject is required";
    }

    if (!formData.description.trim()) {
      newErrors.description =
        "Description is required";
    }

    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail =
        "Email is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    await onCreate(formData);

    // Reset form
    setFormData({
      subject: "",
      description: "",
      customerEmail: "",
      priority: "low",
    });

    setErrors({});
  };

  return (
    <div className="bg-slate-800 p-4 md:p-6 rounded-2xl mt-8">

      <h2 className="text-xl md:text-2xl font-bold mb-6">
        Create Ticket
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        {/* Subject */}
        <div>
          <input
            type="text"
            name="subject"
            placeholder="Ticket Subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3"
          />

          {errors.subject && (
            <p className="text-red-400 text-sm mt-1">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <textarea
            name="description"
            placeholder="Ticket Description"
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 h-28"
          />

          {errors.description && (
            <p className="text-red-400 text-sm mt-1">
              {errors.description}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            name="customerEmail"
            placeholder="Customer Email"
            value={formData.customerEmail}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3"
          />

          {errors.customerEmail && (
            <p className="text-red-400 text-sm mt-1">
              {errors.customerEmail}
            </p>
          )}
        </div>

        {/* Priority */}
        <div>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3"
          >
            <option value="low">
              Low
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="high">
              High
            </option>

            <option value="urgent">
              Urgent
            </option>
          </select>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
        >
          Create Ticket
        </button>

      </form>
    </div>
  );
};

export default CreateTicketForm;