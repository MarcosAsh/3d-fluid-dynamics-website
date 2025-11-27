'use client';

export default function AboutSection() {
  return (
    <div className="bg-gray-800/80 rounded-lg p-6 shadow-lg border border-white/5 backdrop-blur">
      <h2 className="text-xl font-semibold mb-3">About</h2>
      <p className="text-gray-300 leading-relaxed">
        3D Fluid Dynamics Simulator is a GPU-accelerated wind tunnel simulation that visualizes particle flow around a car model using OpenGL compute shaders.
        The simulation features multiple visualization modes including velocity magnitude, flow direction, turbulence detection, and vorticity analysis, allowing you to explore fluid dynamics in real-time.
        Built by Marcos Ashton, Computer Science Student at the University of Exeter.
      </p>
    </div>
  );
}
