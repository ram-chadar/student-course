

import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-20 w-20 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
        </svg>
      </div>
      <h1 className="text-4xl font-bold text-gray-700 mb-2">404</h1>
      <p className="text-lg text-gray-500 mb-6">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
        Go Home
      </Link>
    </div>
  );
}

export default PageNotFound
