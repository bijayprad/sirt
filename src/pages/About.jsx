
export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
      style={{
        backgroundImage: "url('/assets/sirtlogo.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-white/80 p-6 rounded-xl shadow-lg max-w-3xl">
        <h1 className="text-3xl font-bold mb-4">Welcome to SIRT</h1>
        <p>
          The Silkroad Institute of Research and Training is dedicated to
          fostering research and providing quality education across diverse
          disciplines. We aim to bridge the gap between academia and industry
          through innovative training programs and cutting-edge research.
        </p>
      </div>
    </div>
  );
}