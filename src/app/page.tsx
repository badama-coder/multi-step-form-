import { Mainform } from "@/src/components/register/Mainform";
import Galaxy from "@/src/components/animated/Galaxy";
const headline = "Every great story\nbegins with a name.\nLet this be the start\nof yours.";

const HomePage = () => {
  return (
    <div className="flex justify-center items-center w-screen bg-black">
      <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
        <Galaxy
          density={1.4}
          glowIntensity={0.5}
          flareIntensity={1}
          starSpeed={0.5}
          mouseRepulsion
          clickWarp
          starColors={["#ffffff","#bfe3ff","#8fb8ff"]}
          hueShift={140}
          saturation={0}
          starSize={1}
          twinkleIntensity={0.6}
          speed={1}
          rotationSpeed={0.1}
          layers={4}
          direction="forward"
          repulsionStrength={2}
          mouseInteraction
          intro
          lightMode={false}
        />

      </div>
      <div className="absolute">
        <Mainform/>
      </div>
     
    </div>
  )
}

export default HomePage