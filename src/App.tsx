import LogoCloud from './components/LogoCloud';

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source
          src="https://res.cloudinary.com/dklgxqaii/video/upload/v1764058479/Image_Animation_Without_Light_Rays_mb9lih.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10">
        <nav className="flex items-center justify-between px-8 py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full"></div>
            <span className="text-white text-3xl font-medium">Supa</span>
          </div>

          <div className="flex items-center gap-12">
            <a href="#" className="text-white hover:text-gray-300 transition">
              Platform
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition">
              Solutions
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition">
              Docs
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition">
              Pricing
            </a>
          </div>

          <button className="px-6 py-2.5 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition">
            Contact
          </button>
        </nav>

        <div className="flex flex-col items-center justify-center text-center px-8 mt-32">
          <h1 className="text-8xl font-light text-white leading-tight mb-6">
            Let your data
            <br />
            lead your next step
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl mb-12">
            Our AI engine analyzes your data, surfaces key
            <br />
            patterns, and tells you what steps to take next
          </p>

          <button className="px-10 py-5 bg-white text-gray-900 rounded-lg text-xl font-medium hover:bg-gray-100 transition">
            Start Growing Now
          </button>
        </div>

        <div className="mt-48">
          <LogoCloud />
        </div>
      </div>
    </div>
  );
}

export default App;
