'use client';

import { SimulationParams } from '../app/page';

interface ControlPanelProps {
  params: SimulationParams;
  setParams: (params: SimulationParams) => void;
  onRender: () => void;
  disabled: boolean;
}

const vizModes = [
  { value: 0, label: 'Depth', description: 'Color by distance from camera' },
  { value: 1, label: 'Velocity Magnitude', description: 'Blue (slow) → Red (fast)' },
  { value: 2, label: 'Velocity Direction', description: 'RGB = XYZ velocity' },
  { value: 3, label: 'Particle Lifetime', description: 'Age of particles' },
  { value: 4, label: 'Turbulence', description: 'Laminar vs turbulent flow' },
  { value: 5, label: 'Flow Progress', description: 'Rainbow by X position' },
  { value: 6, label: 'Vorticity', description: 'Lateral motion indicator' },
];

const collisionModes = [
  { value: 0, label: 'Off', description: 'No collision detection' },
  { value: 1, label: 'AABB', description: 'Fast bounding box' },
  { value: 2, label: 'Per-Triangle', description: 'Accurate mesh collision' },
];

const models = [
  { value: 'car', label: 'Car Model', description: 'Generic car shape for visualization' },
  { value: 'ahmed25', label: 'Ahmed Body 25°', description: 'CFD benchmark, low drag (Cd ≈ 0.299)' },
  { value: 'ahmed35', label: 'Ahmed Body 35°', description: 'CFD benchmark, high drag (Cd ≈ 0.260)' },
];

export default function ControlPanel({ params, setParams, onRender, disabled }: ControlPanelProps) {
  return (
    <div className="bg-gray-800/80 rounded-lg p-6 shadow-lg border border-white/5 backdrop-blur">
      <h2 className="text-xl font-semibold mb-6">Simulation Parameters</h2>

      {/* Model Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Model</label>
        <select
          value={params.model}
          onChange={(e) => setParams({ ...params, model: e.target.value })}
          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={disabled}
        >
          {models.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          {models.find((m) => m.value === params.model)?.description}
        </p>
      </div>

      {/* Wind Speed */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          Wind Speed: {params.windSpeed.toFixed(1)}
        </label>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={params.windSpeed}
          onChange={(e) => setParams({ ...params, windSpeed: parseFloat(e.target.value) })}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          disabled={disabled}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0</span>
          <span>5</span>
        </div>
      </div>

      {/* Duration */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          Duration: {params.duration}s
        </label>
        <input
          type="range"
          min="5"
          max="30"
          step="5"
          value={params.duration}
          onChange={(e) => setParams({ ...params, duration: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          disabled={disabled}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>5s</span>
          <span>30s</span>
        </div>
      </div>

      {/* Visualization Mode */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Visualization Mode</label>
        <select
          value={params.vizMode}
          onChange={(e) => setParams({ ...params, vizMode: parseInt(e.target.value) })}
          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={disabled}
        >
          {vizModes.map((mode) => (
            <option key={mode.value} value={mode.value}>
              {mode.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          {vizModes.find((m) => m.value === params.vizMode)?.description}
        </p>
      </div>

      {/* Collision Mode */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Collision Mode</label>
        <select
          value={params.collisionMode}
          onChange={(e) => setParams({ ...params, collisionMode: parseInt(e.target.value) })}
          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={disabled}
        >
          {collisionModes.map((mode) => (
            <option key={mode.value} value={mode.value}>
              {mode.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          {collisionModes.find((m) => m.value === params.collisionMode)?.description}
        </p>
      </div>

      {/* Render Button */}
      <button
        onClick={onRender}
        disabled={disabled}
        className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
          disabled
            ? 'bg-gray-600 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
        }`}
      >
        {disabled ? 'Rendering...' : 'Start Render'}
      </button>
    </div>
  );
}