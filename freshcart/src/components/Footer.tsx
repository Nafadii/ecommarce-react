export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Get the FreshCart App
            </h3>
            <p className="text-sm text-gray-500">
              We will send you a link, open it on your phone to download the
              app.
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="Email..."
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm flex-1 md:w-72 focus:outline-none focus:ring-2 focus:ring-green-600"
            />
            <button className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition whitespace-nowrap">
              Share App Link
            </button>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} FreshCart E-Commerce. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
