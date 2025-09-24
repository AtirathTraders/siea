import { useState } from "react";
import { db } from "../firebasefeedback";
import { ref, push, set } from "firebase/database";

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    requirements: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    // For phone, allow only digits and optional "+" at the start
    if (name === "phone") {
      const cleanedValue = value.replace(/[^0-9+]/g, ""); // Allow only digits and +
      if (cleanedValue.startsWith("+")) {
        // If starts with +, ensure rest are digits and total length <= 15
        const digits = cleanedValue.slice(1).replace(/[^0-9]/g, "");
        setFormData({ ...formData, [name]: "+" + digits });
      } else {
        // Otherwise, only digits, max 14 (to allow + and 14 digits total)
        const digits = cleanedValue.replace(/[^0-9]/g, "");
        setFormData({ ...formData, [name]: digits });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create a new entry under "feedbacks"
      const feedbackRef = push(ref(db, "feedbacks"));
      await set(feedbackRef, {
        ...formData,
        createdAt: new Date().toISOString(),
      });

      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", country: "", requirements: "" });
    } catch (error) {
      console.error("Error saving feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact" className="tw-min-h-screen tw-w-full tw-py-8 sm:tw-py-10 tw-px-4 sm:tw-px-6">
      <h1 className="tw-text-2xl sm:tw-text-3xl tw-font-bold tw-text-yellow-400 tw-mb-4">Feedback</h1>
      <p className="tw-text-base sm:tw-text-lg tw-text-yellow-400 tw-mb-6">
        Share your requirements — variety, grade, packaging, destination port.
      </p>

      <form onSubmit={handleSubmit} className="tw-space-y-3">
        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-3 sm:tw-gap-4">
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1">Your Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg"
              placeholder="Full Name"
            />
          </div>
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg"
              placeholder="email@company.com"
            />
          </div>
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1">Phone / WhatsApp</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              maxLength={15} // Max 15 characters (including +)
              pattern="\+?[0-9]*" // Allow optional + followed by digits
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg"
              placeholder="+91 98765 43210"
              title="Phone number should start with an optional '+' followed by digits only (max 15 characters)."
            />
          </div>
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1">Destination Country</label>
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg"
              placeholder="UAE, USA, UK, ..."
            />
          </div>
          <div className="md:tw-col-span-2">
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1">Requirements</label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg"
              rows={4}
              placeholder="Variety, grade, quantity, packaging, incoterms..."
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="tw-px-6 tw-py-2 tw-bg-yellow-400 tw-text-black tw-rounded-lg tw-font-semibold"
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
        {success && <p className="tw-text-green-400 tw-mt-2">✅ Feedback submitted successfully!</p>}
      </form>
    </div>
  );
}