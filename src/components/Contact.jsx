import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (!form.message.trim()) e.message = "Message cannot be empty.";
    else if (form.message.trim().length < 10)
      e.message = "Message must be at least 10 characters.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validate();
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
    } else {
      setErrors({});
      setSubmitted(true);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  return (
    <section className="my-12" id="contact">

      <h2 className="text-3xl font-semibold text-emerald-400">
        Contact
      </h2>

      <div className="mt-6 rounded-2xl p-8 border max-w-lg bg-gray-900 border-gray-800">

        {submitted ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-white">Message Sent!</h3>
            <p className="mt-2 text-sm text-gray-400">
              Thank you for reaching out. I'll get back to you soon.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({ name: "", email: "", message: "" });
              }}
              className="mt-6 text-sm text-emerald-400 hover:underline"
            >
              Send another message
            </button>
          </div>

        ) : (
          <form onSubmit={handleSubmit} noValidate>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-1 text-gray-300">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Juan dela Cruz"
                className={`w-full rounded-xl px-4 py-3 text-sm border outline-none transition focus:ring-2 focus:ring-emerald-500 bg-gray-800 border-gray-700 text-white placeholder-gray-500 ${errors.name ? "border-red-500" : ""}`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-1 text-gray-300">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@email.com"
                className={`w-full rounded-xl px-4 py-3 text-sm border outline-none transition focus:ring-2 focus:ring-emerald-500 bg-gray-800 border-gray-700 text-white placeholder-gray-500 ${errors.email ? "border-red-500" : ""}`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="mb-5">
              <label className="block text-sm font-semibold mb-1 text-gray-300">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Write your message here..."
                className={`w-full rounded-xl px-4 py-3 text-sm border outline-none transition focus:ring-2 focus:ring-emerald-500 bg-gray-800 border-gray-700 text-white placeholder-gray-500 resize-none ${errors.message ? "border-red-500" : ""}`}
              />
              {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-sm bg-emerald-600 text-white hover:bg-emerald-500 active:scale-95 transition-all duration-150"
            >
              Send Message
            </button>

          </form>
        )}

      </div>
    </section>
  );
};

export default Contact;