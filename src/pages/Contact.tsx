import { Mail, Phone, MapPin, Clock } from "lucide-react";

function Contact() {
  return (
    <section className="bg-[#2B1608] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-[#D4A373] text-sm font-semibold">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold text-white mt-3">
            We'd Love To Hear From You
          </h2>

          <p className="text-gray-300 mt-5 max-w-2xl mx-auto">
            Have questions or want to reserve a table? Send us a message and
            we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Contact Information */}
          <div className="space-y-8">

            <div className="flex items-center gap-5">
              <div className="bg-[#8B4513] p-4 rounded-full">
                <MapPin className="text-white" size={24} />
              </div>

              <div>
                <h3 className="text-white text-xl font-semibold">
                  Our Location
                </h3>

                <p className="text-gray-300">
                  123 Coffee Street, Lagos, Nigeria
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-[#8B4513] p-4 rounded-full">
                <Phone className="text-white" size={24} />
              </div>

              <div>
                <h3 className="text-white text-xl font-semibold">
                  Phone Number
                </h3>

                <p className="text-gray-300">
                  +234 903 502 6693
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-[#8B4513] p-4 rounded-full">
                <Mail className="text-white" size={24} />
              </div>

              <div>
                <h3 className="text-white text-xl font-semibold">
                  Email Address
                </h3>

                <p className="text-gray-300">
                  ifunanyaanurudu390@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="bg-[#8B4513] p-4 rounded-full">
                <Clock className="text-white" size={24} />
              </div>

              <div>
                <h3 className="text-white text-xl font-semibold">
                  Opening Hours
                </h3>

                <p className="text-gray-300">
                  Monday - Sunday
                  <br />
                  8:00 AM - 10:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-[#3B2416] rounded-3xl p-10 shadow-xl">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-[#4B2E1E] text-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#D4A373]"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-[#4B2E1E] text-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#D4A373]"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-[#4B2E1E] text-white p-4 rounded-xl outline-none focus:ring-2 focus:ring-[#D4A373]"
              />

              <textarea
                rows={6}
                placeholder="Write your message..."
                className="w-full bg-[#4B2E1E] text-white p-4 rounded-xl outline-none resize-none focus:ring-2 focus:ring-[#D4A373]"
              />

              <button
                className="w-full bg-[#8B4513] hover:bg-[#A0522D] text-white py-4 rounded-xl font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;