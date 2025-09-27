const Home = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <img
        src="/img.jpg"
        alt="Next.js Logo"
        className="w-40 h-40 mb-4"
      />
      <h1 className="text-3xl font-bold mb-2">Welcome to My Website</h1>
      <p className="text-gray-700 max-w-md">
        This is a simple Next.js 15 + TypeScript + Tailwind CSS website.
      </p>
    </div>
  );
};

export default Home;
