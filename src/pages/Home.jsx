export default function Home() {
  return (
    <div className="space-y-16">

      {/* Hero Section */}
      <section
        className="relative h-[500px] flex items-center justify-center text-white"
        style={{
          backgroundImage: "url('/assets/sirt.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-blue-900/70"></div>

        {/* Content */}
        <div className="relative text-center px-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            SIRT – Silkroad Institute of Research and Training
          </h1>
          <p className="text-lg md:text-2xl mb-6 drop-shadow-md">
            Empowering researchers with modern technology and research excellence
          </p>
          <a
            href="/about"
            className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg shadow hover:shadow-lg hover:bg-gray-100 transition-all"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Courses Section */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Our Courses</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Data Analysis Training",
              description: "Learn computer applications, Python, and statistics for research."
            },
            {
              title: "Information Technology Training",
              description: "Gain skills in programming, web development, and IT solutions."
            },
            {
              title: "Research Work",
              description: "Assist in real research projects and publications."
            }
          ].map((course, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all"
            >
              <h3 className="text-xl font-semibold mb-3">{course.title}</h3>
              <p className="text-gray-600">{course.description}</p>
              <a href="/courses" className="mt-4 inline-block text-blue-600 font-semibold hover:underline">
                Learn More
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-center py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md">
          Join SIRT Today
        </h2>
        <p className="text-lg md:text-xl mb-6 drop-shadow-sm">
          Apply for your course and become a part of our community
        </p>
        <a
          href="/contact"
          className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow hover:shadow-lg hover:bg-gray-100 transition-all"
        >
          Apply Now
        </a>
      </section>

    </div>
  );
}
