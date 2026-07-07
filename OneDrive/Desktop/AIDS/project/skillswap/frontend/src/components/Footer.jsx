const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              SkillSwap
            </h2>

            <p className="text-sm leading-7">
              Learn, teach and grow together through skill exchange.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              Explore
            </h3>

            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Features</li>
              <li className="hover:text-white cursor-pointer">Categories</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              Company
            </h3>

            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
              <li className="hover:text-white cursor-pointer">Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">
              Legal
            </h3>

            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-white cursor-pointer">
                Terms of Service
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          © 2026 SkillSwap. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;