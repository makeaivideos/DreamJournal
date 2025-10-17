import { GLSLHills } from "./components/ui/glsl-hills";
import { GlowCard } from "./components/ui/spotlight-card";
import LoadingScreen from "./components/ui/loading-screen";

export default function Page() {
  return (
    <div>
      <LoadingScreen />
      <GLSLHills />
      <GlowCard>
        <h2 className="text-white">Welcome to Dream Journal</h2>
      </GlowCard>
    </div>
  );
}