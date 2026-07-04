import type{JSX} from "react";



const About = (): JSX.Element => {
    return (  <section
      id="about"
      className="bg-[#24160D] py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-[#D4A373] uppercase tracking-widest">
            About Us
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Made With Passion,
            <br />
            Served With Love
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <img
              src="/coffee.png"
              alt="Coffee Beans"
              className="rounded-3xl shadow-lg"
            />
          </div>

          {/* Right Side */}
          <div className="border border-[#D4A373]/20 rounded-3xl p-8">

            <h3 className="text-3xl font-bold text-white mb-6">
              Your Favourite Coffee Spot
            </h3>

            <p className="text-[#FAF3E0] leading-8 mb-4">
              At Coffee House, we believe every cup tells a story.
              Our beans are carefully selected from trusted farms
              and roasted to perfection to deliver a rich and
              unforgettable coffee experience.
            </p>

            <p className="text-[#FAF3E0] leading-8 mb-8">
              Whether you're starting your morning, meeting
              friends, or taking a break from a busy day,
              our café provides the perfect atmosphere to
              enjoy premium coffee and delicious pastries.
            </p>

            <div className="grid grid-cols-2 gap-6">

              <div>
                <h4 className="text-[#D4A373] text-3xl font-bold">
                  10+
                </h4>

                <p className="text-white">
                  Years Experience
                </p>
              </div>

              <div>
                <h4 className="text-[#D4A373] text-3xl font-bold">
                  5000+
                </h4>

                <p className="text-white">
                  Happy Customers
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;