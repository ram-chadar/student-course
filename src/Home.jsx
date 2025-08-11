
const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 flex flex-col items-center justify-center">
            <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full text-center">
                <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to Student Course Portal</h1>
                <p className="text-gray-600 mb-6">
                    Manage your courses, track your progress, and explore new learning opportunities.
                </p>
                
            </div>
            <footer className="mt-8 text-gray-500">
                &copy; {new Date().getFullYear()} Student Course Portal
            </footer>
        </div>
    );
};

export default Home;