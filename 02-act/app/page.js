"use client";

import { useState, useEffect } from "react";
import RobotDisplay from "./components/RobotDisplay";

export default function HomePage() {
  const [role, setRole] = useState("Medic");
  const [power, setPower] = useState(70);
  const [destroyTimer, setDestroyTimer] = useState(null);
  const [destroyed, setDestroyed] = useState(false);

  // Countdown logic
  useEffect(() => {
    if (destroyTimer === null) return;

    if (destroyTimer === 0) {
      setDestroyed(true);
      return;
    }

    const timer = setTimeout(() => {
      setDestroyTimer((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [destroyTimer]);

  const charge = () => {
    if (!destroyed) setPower((prev) => Math.min(prev + 10, 100));
  };

  const drain = () => {
    if (!destroyed) setPower((prev) => Math.max(prev - 10, 0));
  };

  const handleSelfDestruct = () => {
    if (!destroyed) {
      setDestroyTimer(5);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-3xl space-y-10">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            AI Identity Generator
          </h1>
          <p className="text-neutral-400">
            Configure your autonomous unit
          </p>
        </div>

        {/* Controls */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-6 shadow-xl">
          
          {/* Role Controls */}
          <div>
            <h2 className="text-sm uppercase tracking-wider text-neutral-400 mb-3">
              Role
            </h2>
            <div className="flex gap-4">
              {["Medic", "Warrior", "Artist"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                    ${
                      role === r
                        ? "bg-white text-black"
                        : "bg-neutral-800 hover:bg-neutral-700"
                    }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Power Controls */}
          <div>
            <h2 className="text-sm uppercase tracking-wider text-neutral-400 mb-3">
              Power Level
            </h2>
            <div className="flex gap-4">
              <button
                onClick={charge}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 transition font-medium"
              >
                Charge +10
              </button>
              <button
                onClick={drain}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 transition font-medium"
              >
                Drain -10
              </button>
              <button
                onClick={handleSelfDestruct}
                className="ml-auto px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-semibold transition"
              >
                Self-Destruct
              </button>
            </div>
          </div>

          {destroyTimer !== null && !destroyed && (
            <p className="text-center text-yellow-400 font-semibold">
              Self-destruct in {destroyTimer}...
            </p>
          )}
        </div>

        {/* Robot Display */}
        <div className="flex justify-center">
          {!destroyed ? (
            <RobotDisplay role={role} power={power} />
          ) : (
            <div className="text-7xl animate-pulse">💥</div>
          )}
        </div>
      </div>
    </main>
  );
}