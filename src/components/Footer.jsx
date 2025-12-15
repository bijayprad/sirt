export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h3 className="font-bold text-lg mb-4">About SIRT</h3>
          <p className="text-gray-200">
            Silkroad Institute of Research and Training is committed to empowering researchers with modern technology and excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/courses" className="hover:underline">Courses</a></li>
            <li><a href="/research" className="hover:underline">Research Journal</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact Us</h3>
          <p>Email: info@sirt.edu.np</p>

          <p>Address: Kathmandu, Nepal</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-300 mt-8">
        &copy; {new Date().getFullYear()} SIRT. All rights reserved.
      </div>
    </footer>
  );
}


