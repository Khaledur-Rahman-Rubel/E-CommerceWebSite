const ContactUs = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <form className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-primary"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-semibold py-2 rounded-lg hover:bg-primary/80 transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Information */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Our Office</h2>
            <p className="text-gray-600 dark:text-gray-300">
              123 Main Street, Dhaka, Bangladesh
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Phone</h2>
            <p className="text-gray-600 dark:text-gray-300">+880 1234 567890</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Email</h2>
            <p className="text-gray-600 dark:text-gray-300">
              support@yourcompany.com
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2">Working Hours</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Sat–Thu: 9:00 AM – 6:00 PM <br />
              Friday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
