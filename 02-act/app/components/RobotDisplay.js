export default function RobotDisplay({ role, power }) {
  const isCritical = power < 20;

  const roleConfig = {
    Medic: {
      bg: "bg-emerald-700",
      icon: "💊",
    },
    Warrior: {
      bg: "bg-red-700",
      icon: "⚔️",
    },
    Artist: {
      bg: "bg-purple-700",
      icon: "🎨",
    },
  };

  const current = roleConfig[role];

  return (
    <div
      className={`${current.bg} w-80 rounded-3xl shadow-2xl p-8 transition-all duration-300`}
    >
      <div className="flex flex-col items-center text-center space-y-6">
        
        {/* Icon */}
        <div className="text-6xl">
          {isCritical ? "⚠️" : current.icon}
        </div>

        {/* Role */}
        <div>
          <h3 className="text-2xl font-semibold tracking-wide">
            {role} Unit
          </h3>
          <p className="text-sm opacity-80">
            Autonomous AI Entity
          </p>
        </div>

        {/* Power Bar */}
        <div className="w-full">
          <div className="flex justify-between text-xs mb-2">
            <span>Power</span>
            <span>{power}%</span>
          </div>

          <div className="w-full h-3 bg-black/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${power}%` }}
            />
          </div>
        </div>

        {/* Critical Warning */}
        {isCritical && (
          <div className="bg-black/30 px-4 py-2 rounded-lg text-sm font-semibold">
            ⚠️ CRITICAL POWER LEVEL
          </div>
        )}
      </div>
    </div>
  );
}