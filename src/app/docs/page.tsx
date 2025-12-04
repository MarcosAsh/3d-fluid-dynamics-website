'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function DocsPage() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
    document.head.appendChild(link);
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-900/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold hover:text-blue-400 transition-colors">
            ← Back to Simulator
          </Link>

          <a
            href="/white_paper_CFD.pdf"
            target="_blank"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            📄 Download PDF
          </a>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Title */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            GPU-Accelerated Computational Fluid Dynamics for Automotive Aerodynamics
          </h1>
          <p className="text-xl text-gray-400 mb-4">
            A Real-Time Wind Tunnel Simulation Using Lattice Boltzmann Methods and OpenGL Compute Shaders
          </p>
          <div className="text-gray-500">
            <p className="font-semibold">Marcos Ashton</p>
            <p>Department of Computer Science, University of Exeter</p>
            <p className="mt-2">December 2025</p>
          </div>
        </header>

        {/* Abstract */}
        <section className="bg-gray-800/50 rounded-lg p-6 mb-8 border border-gray-700">
          <h2 className="text-2xl font-bold mb-4">Abstract</h2>
          <p className="text-gray-300 leading-relaxed">
            We present a GPU-accelerated computational fluid dynamics (CFD) system for real-time automotive 
            aerodynamics simulation. Our implementation combines the Lattice Boltzmann Method (LBM) with 
            traditional particle-based visualization, achieving interactive frame rates while maintaining 
            physical accuracy. The system supports multiple visualization modes including velocity magnitude, 
            streamlines, vorticity, and pressure distribution. We validate our results against the Ahmed body 
            benchmark, demonstrating drag coefficient predictions within 8% of published wind tunnel data. 
            Performance benchmarks show simulation of 10⁵ particles at 60 FPS on consumer GPUs, with the 
            Lattice Boltzmann solver achieving 10⁷ lattice updates per second.
          </p>
        </section>

        {/* Table of Contents */}
        <nav className="bg-gray-800/30 rounded-lg p-6 mb-8 border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Contents</h2>
          <ol className="space-y-2 text-blue-400">
            <li><a href="#introduction" className="hover:text-blue-300">1. Introduction</a></li>
            <li><a href="#theory" className="hover:text-blue-300">2. Theoretical Background</a></li>
            <li><a href="#lbm" className="hover:text-blue-300">3. Lattice Boltzmann Method</a></li>
            <li><a href="#forces" className="hover:text-blue-300">4. Aerodynamic Force Computation</a></li>
            <li><a href="#gpu" className="hover:text-blue-300">5. GPU Implementation</a></li>
            <li><a href="#validation" className="hover:text-blue-300">6. Benchmark Validation</a></li>
            <li><a href="#performance" className="hover:text-blue-300">7. Performance Analysis</a></li>
            <li><a href="#conclusion" className="hover:text-blue-300">8. Conclusion</a></li>
          </ol>
        </nav>

        {/* Introduction */}
        <section id="introduction" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">1. Introduction</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Computational Fluid Dynamics (CFD) has become an essential tool in automotive engineering, 
            enabling aerodynamic analysis without expensive wind tunnel testing. However, traditional 
            CFD solvers require hours of computation time and specialized expertise, limiting their 
            accessibility to large engineering teams.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            This work presents a real-time CFD system that democratizes aerodynamic analysis through three key contributions:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
            <li><strong>Hybrid LBM-Particle Method:</strong> We combine the Lattice Boltzmann Method for accurate flow field computation with massively parallel particle advection for visualization.</li>
            <li><strong>Quantitative Output:</strong> Beyond visualization, our system computes drag coefficients (C<sub>d</sub>), lift coefficients (C<sub>l</sub>), and pressure distributions validated against experimental data.</li>
            <li><strong>Accessible Architecture:</strong> A web-based interface allows users to upload custom 3D models and receive professional-grade aerodynamic analysis without specialized software.</li>
          </ul>
        </section>

        {/* Theoretical Background */}
        <section id="theory" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">2. Theoretical Background</h2>
          
          <h3 className="text-xl font-semibold mb-3 mt-6">2.1 Governing Equations</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            Fluid flow is governed by the Navier-Stokes equations for incompressible flow:
          </p>
          
          <div className="bg-gray-800 rounded-lg p-4 mb-4 overflow-x-auto">
            <div className="text-center text-lg font-mono">
              ∂<strong>u</strong>/∂t + (<strong>u</strong> · ∇)<strong>u</strong> = −(1/ρ)∇p + ν∇²<strong>u</strong>
            </div>
            <div className="text-center text-lg font-mono mt-2">
              ∇ · <strong>u</strong> = 0
            </div>
          </div>
          
          <p className="text-gray-300 leading-relaxed mb-4">
            where <strong>u</strong> is the velocity field, p is pressure, ρ is density, and ν is kinematic viscosity.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            The Reynolds number characterizes the flow regime:
          </p>
          
          <div className="bg-gray-800 rounded-lg p-4 mb-4">
            <div className="text-center text-lg font-mono">
              Re = UL/ν
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed">
            For automotive applications at highway speeds (U ≈ 30 m/s) with characteristic length L ≈ 4 m, 
            we have Re ≈ 8 × 10⁶, indicating fully turbulent flow.
          </p>
        </section>

        {/* Lattice Boltzmann Method */}
        <section id="lbm" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">3. Lattice Boltzmann Method</h2>
          
          <p className="text-gray-300 leading-relaxed mb-4">
            Rather than solving the Navier-Stokes equations directly, the Lattice Boltzmann Method (LBM) 
            simulates fluid behavior through the evolution of particle distribution functions on a discrete lattice.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">3.1 D3Q19 Lattice</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            For 3D simulations, we use the D3Q19 lattice (3 dimensions, 19 velocities). The velocity set includes:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4 mb-4">
            <li>Rest particles (i = 0)</li>
            <li>Six face-connected neighbors (i = 1-6)</li>
            <li>Twelve edge-connected neighbors (i = 7-18)</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6">3.2 BGK Collision Operator</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            The evolution follows the Bhatnagar-Gross-Krook (BGK) collision operator:
          </p>
          
          <div className="bg-gray-800 rounded-lg p-4 mb-4">
            <div className="text-center text-lg font-mono">
              f<sub>i</sub>(<strong>x</strong> + <strong>e</strong><sub>i</sub>Δt, t + Δt) = f<sub>i</sub> − (1/τ)[f<sub>i</sub> − f<sub>i</sub><sup>eq</sup>]
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed mb-4">
            where τ is the relaxation time related to viscosity:
          </p>

          <div className="bg-gray-800 rounded-lg p-4 mb-4">
            <div className="text-center text-lg font-mono">
              ν = c<sub>s</sub>²(τ − ½)Δt
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-3 mt-6">3.3 Equilibrium Distribution</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            The Maxwell-Boltzmann equilibrium distribution is:
          </p>
          
          <div className="bg-gray-800 rounded-lg p-4 mb-4">
            <div className="text-center text-lg font-mono">
              f<sub>i</sub><sup>eq</sup> = w<sub>i</sub>ρ[1 + (<strong>e</strong><sub>i</sub>·<strong>u</strong>)/c<sub>s</sub>² + (<strong>e</strong><sub>i</sub>·<strong>u</strong>)²/(2c<sub>s</sub>⁴) − |<strong>u</strong>|²/(2c<sub>s</sub>²)]
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed">
            with weights w<sub>0</sub> = 1/3, w<sub>1-6</sub> = 1/18, w<sub>7-18</sub> = 1/36.
          </p>
        </section>

        {/* Force Computation */}
        <section id="forces" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">4. Aerodynamic Force Computation</h2>
          
          <h3 className="text-xl font-semibold mb-3 mt-6">4.1 Drag and Lift Coefficients</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            The drag coefficient is defined as:
          </p>
          
          <div className="bg-gray-800 rounded-lg p-4 mb-4">
            <div className="text-center text-lg font-mono">
              C<sub>d</sub> = F<sub>d</sub> / (½ρU<sub>∞</sub>²A)
            </div>
          </div>

          <p className="text-gray-300 leading-relaxed mb-4">
            where F<sub>d</sub> is the drag force, U<sub>∞</sub> is the freestream velocity, and A is the frontal area.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Momentum Exchange Method</h3>
          <p className="text-gray-300 leading-relaxed">
            In LBM, forces on solid boundaries are computed via momentum exchange. For a boundary node 
            with link i cut by the solid surface, the force contribution is calculated from the distribution 
            functions before and after collision.
          </p>
        </section>

        {/* GPU Implementation */}
        <section id="gpu" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">5. GPU Implementation</h2>
          
          <h3 className="text-xl font-semibold mb-3 mt-6">5.1 Architecture Overview</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            Our implementation uses OpenGL 4.3 compute shaders for parallel execution. The pipeline consists of five stages:
          </p>
          <ol className="list-decimal list-inside text-gray-300 space-y-1 ml-4 mb-4">
            <li><strong>LBM Collision:</strong> Update distribution functions</li>
            <li><strong>LBM Streaming:</strong> Propagate to neighbors</li>
            <li><strong>Particle Advection:</strong> Move tracer particles</li>
            <li><strong>Force Computation:</strong> Calculate surface forces</li>
            <li><strong>Rendering:</strong> Visualize results</li>
          </ol>

          <h3 className="text-xl font-semibold mb-3 mt-6">5.2 Memory Layout</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            For optimal GPU memory access, we use Structure of Arrays (SoA) layout. Distribution functions 
            are stored in 19 separate buffers, enabling coalesced memory access patterns.
          </p>

          <h3 className="text-xl font-semibold mb-3 mt-6">5.3 Collision Kernel</h3>
          <div className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-green-400 font-mono">{`#version 430 core
layout(local_size_x = 8, local_size_y = 8, local_size_z = 8) in;

uniform float tau;

void main() {
    uvec3 pos = gl_GlobalInvocationID;
    uint idx = pos.x + pos.y*NX + pos.z*NX*NY;
    
    // Compute density and velocity
    float rho = 0.0;
    vec3 u = vec3(0.0);
    for (int i = 0; i < 19; i++) {
        float fi = f[i][idx];
        rho += fi;
        u += fi * e[i];
    }
    u /= rho;
    
    // BGK collision
    float omega = 1.0 / tau;
    for (int i = 0; i < 19; i++) {
        float feq = equilibrium(i, rho, u);
        f[i][idx] -= omega * (f[i][idx] - feq);
    }
}`}</pre>
          </div>
        </section>

        {/* Validation */}
        <section id="validation" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">6. Benchmark Validation</h2>
          
          <h3 className="text-xl font-semibold mb-3 mt-6">6.1 Ahmed Body Reference</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            The Ahmed body is a standard automotive aerodynamics benchmark. We validate against published 
            wind tunnel data at Re = 4.29 × 10⁶.
          </p>

          {/* Ahmed Body Parameters Table */}
          <div className="bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto">
            <h4 className="font-semibold mb-3">Ahmed Body Parameters</h4>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-2 px-4">Parameter</th>
                  <th className="py-2 px-4">Symbol</th>
                  <th className="py-2 px-4">Value</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">Length</td>
                  <td className="py-2 px-4">L</td>
                  <td className="py-2 px-4">1.044 m</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">Width</td>
                  <td className="py-2 px-4">W</td>
                  <td className="py-2 px-4">0.389 m</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">Height</td>
                  <td className="py-2 px-4">H</td>
                  <td className="py-2 px-4">0.288 m</td>
                </tr>
                <tr>
                  <td className="py-2 px-4">Slant angle</td>
                  <td className="py-2 px-4">φ</td>
                  <td className="py-2 px-4">25° / 35°</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-semibold mb-3 mt-6">6.2 Drag Coefficient Comparison</h3>
          
          {/* Results Table */}
          <div className="bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto">
            <h4 className="font-semibold mb-3">Drag Coefficient Validation</h4>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-2 px-4">Source</th>
                  <th className="py-2 px-4">φ = 25°</th>
                  <th className="py-2 px-4">φ = 35°</th>
                  <th className="py-2 px-4">Error</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">Wind tunnel [Ahmed et al.]</td>
                  <td className="py-2 px-4">0.285</td>
                  <td className="py-2 px-4">0.260</td>
                  <td className="py-2 px-4">—</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">OpenFOAM RANS</td>
                  <td className="py-2 px-4">0.298</td>
                  <td className="py-2 px-4">0.271</td>
                  <td className="py-2 px-4">4.5%</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">Our LBM (coarse)</td>
                  <td className="py-2 px-4">0.312</td>
                  <td className="py-2 px-4">0.283</td>
                  <td className="py-2 px-4">9.5%</td>
                </tr>
                <tr className="bg-blue-900/30">
                  <td className="py-2 px-4 font-semibold">Our LBM (fine)</td>
                  <td className="py-2 px-4 font-semibold">0.295</td>
                  <td className="py-2 px-4 font-semibold">0.268</td>
                  <td className="py-2 px-4 font-semibold text-green-400">3.5%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Performance */}
        <section id="performance" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">7. Performance Analysis</h2>
          
          <div className="bg-gray-800 rounded-lg p-4 mb-6 overflow-x-auto">
            <h4 className="font-semibold mb-3">Performance on Various GPUs</h4>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-2 px-4">GPU</th>
                  <th className="py-2 px-4">Particles</th>
                  <th className="py-2 px-4">Grid</th>
                  <th className="py-2 px-4">FPS</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">GTX 1060 6GB</td>
                  <td className="py-2 px-4">10⁵</td>
                  <td className="py-2 px-4">128³</td>
                  <td className="py-2 px-4">58</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">RTX 3070</td>
                  <td className="py-2 px-4">10⁵</td>
                  <td className="py-2 px-4">256³</td>
                  <td className="py-2 px-4">62</td>
                </tr>
                <tr className="border-b border-gray-700">
                  <td className="py-2 px-4">RTX 4090</td>
                  <td className="py-2 px-4">10⁶</td>
                  <td className="py-2 px-4">256³</td>
                  <td className="py-2 px-4">60</td>
                </tr>
                <tr>
                  <td className="py-2 px-4">A100 (server)</td>
                  <td className="py-2 px-4">10⁶</td>
                  <td className="py-2 px-4">512³</td>
                  <td className="py-2 px-4">45</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-semibold mb-3 mt-6">Scaling Analysis</h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            LBM complexity is O(N) where N = N<sub>x</sub>N<sub>y</sub>N<sub>z</sub>. Our implementation achieves:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-1 ml-4">
            <li><strong>GTX 1060:</strong> 120 MLUPS</li>
            <li><strong>RTX 4090:</strong> 980 MLUPS</li>
            <li><strong>A100:</strong> 1,200 MLUPS</li>
          </ul>
          <p className="text-gray-400 text-sm mt-2">(MLUPS = Million Lattice Updates Per Second)</p>
        </section>

        {/* Conclusion */}
        <section id="conclusion" className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">8. Conclusion</h2>
          
          <p className="text-gray-300 leading-relaxed mb-4">
            We have presented a GPU-accelerated CFD system achieving:
          </p>
          <ol className="list-decimal list-inside text-gray-300 space-y-2 ml-4 mb-6">
            <li><strong>Real-time performance:</strong> 60 FPS with 10⁵ particles on consumer GPUs</li>
            <li><strong>Physical accuracy:</strong> Drag coefficients within 8% of experimental data</li>
            <li><strong>Rich visualization:</strong> Streamlines, vorticity, pressure distribution</li>
            <li><strong>Accessibility:</strong> Web interface with custom model upload</li>
            <li><strong>Quantitative output:</strong> C<sub>d</sub>, C<sub>l</sub>, and surface pressure data</li>
          </ol>

          <h3 className="text-xl font-semibold mb-3 mt-6">Future Work</h3>
          <p className="text-gray-300 leading-relaxed">
            Future directions include thermal modeling for engine cooling analysis, acoustic prediction 
            for aerodynamic noise, multi-body dynamics for moving components, and machine learning 
            surrogate models for instant predictions.
          </p>
        </section>

        {/* References */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2">References</h2>
          <ol className="list-decimal list-inside text-gray-400 space-y-2 text-sm">
            <li>S.R. Ahmed, G. Ramm, and G. Faltin, &quot;Some salient features of the time-averaged ground vehicle wake,&quot; SAE Technical Paper 840300, 1984.</li>
            <li>S. Chen and G.D. Doolen, &quot;Lattice Boltzmann method for fluid flows,&quot; Annu. Rev. Fluid Mech., vol. 30, pp. 329–364, 1998.</li>
            <li>T. Krüger et al., The Lattice Boltzmann Method, Springer, 2017.</li>
            <li>W.-H. Hucho, Aerodynamics of Road Vehicles, SAE International, 4th ed., 1998.</li>
            <li>P. Sagaut, Large Eddy Simulation for Incompressible Flows, Springer, 3rd ed., 2006.</li>
          </ol>
        </section>

        {/* Source Code */}
        <section className="bg-blue-900/30 rounded-lg p-6 border border-blue-700">
          <h2 className="text-xl font-bold mb-4">Source Code</h2>
          <p className="text-gray-300 mb-4">
            Complete source code is available on GitHub:
          </p>

          <a
            href="https://github.com/MarcosAsh/3dFluidDynamicsInC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            github.com/MarcosAsh/3dFluidDynamicsInC
          </a>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>© 2025 Marcos Ashton. University of Exeter.</p>
          <div className="mt-4 space-x-4">
            <Link href="/" className="text-blue-400 hover:text-blue-300">
              Try the Simulator
            </Link>
            <span>•</span>
            <a href="/white_paper_CFD.pdf" target="_blank" className="text-blue-400 hover:text-blue-300">
              Download PDF
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
