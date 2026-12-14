import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars, TorusKnot, Sparkles, Environment } from "@react-three/drei";
import { useRef } from "react";
function Sculpture(){
  const group=useRef();
  useFrame((state,delta)=>{if(group.current){group.current.rotation.y+=delta*.12;group.current.rotation.x=Math.sin(state.clock.elapsedTime*.22)*.12;}});
  return <group ref={group}>
    <Float speed={1.25} rotationIntensity={.35} floatIntensity={.55}>
      <mesh rotation={[.3,.2,0]}>
        <torusKnotGeometry args={[1.05,.24,180,24,2,5]}/>
        <MeshDistortMaterial color="#788cff" metalness={.78} roughness={.16} distort={.16} speed={1.5}/>
      </mesh>
    </Float>
    <mesh rotation={[1.2,.2,.4]}><torusGeometry args={[1.65,.009,12,160]}/><meshBasicMaterial color="#8193f5" transparent opacity={.55}/></mesh>
    <mesh rotation={[.5,.9,.2]}><torusGeometry args={[1.9,.006,8,160]}/><meshBasicMaterial color="#63cbd0" transparent opacity={.4}/></mesh>
    <Float speed={2} floatIntensity={1}><mesh position={[1.65,.85,.3]}><octahedronGeometry args={[.13,0]}/><meshStandardMaterial color="#72dce8" emissive="#286b91" emissiveIntensity={1.5}/></mesh></Float>
    <Float speed={1.7} floatIntensity={1.2}><mesh position={[-1.5,-.8,.4]}><icosahedronGeometry args={[.11,1]}/><meshStandardMaterial color="#b5a3ff" metalness={.7} roughness={.2}/></mesh></Float>
  </group>
}
export default function Scene3D(){
 return <div className="scene3d"><Canvas camera={{position:[0,0,5.6],fov:42}} dpr={[1,1.7]}>
   <ambientLight intensity={.8}/><pointLight position={[4,4,4]} intensity={28} color="#788cff"/><pointLight position={[-4,-2,3]} intensity={18} color="#63cbd0"/>
   <Stars radius={40} depth={22} count={900} factor={2.4} fade speed={.35}/><Sparkles count={55} scale={5.5} size={2} speed={.25} color="#b5a3ff"/>
   <Sculpture/><Environment preset="city"/>
 </Canvas></div>
}
