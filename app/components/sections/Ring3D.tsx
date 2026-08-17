"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCw, Hand } from "lucide-react";
import { FadeIn } from "../ui/FadeIn";

/**
 * Modelo 3D do anel dourado.
 * Construído com TorusGeometry + pedras cravejadas em volta.
 */
function GoldRing({ drag }: { drag: boolean }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  // rotação automática suave quando o usuário não está arrastando
  useFrame((_, delta) => {
    if (group.current && !drag) {
      group.current.rotation.y += delta * 0.25;
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.05;
    }
  });

  // gera pedras em volta do anel
  const stones: { pos: [number, number, number]; rot: [number, number, number] }[] = [];
  const stoneCount = 16;
  for (let i = 0; i < stoneCount; i++) {
    const angle = (i / stoneCount) * Math.PI * 2;
    const r = 1.35;
    stones.push({
      pos: [Math.cos(angle) * r, Math.sin(angle) * r, 0],
      rot: [0, 0, angle + Math.PI / 2],
    });
  }

  return (
    <group ref={group} rotation={[0.2, 0, 0]}>
      {/* corpo principal do anel (torus grosso) */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1.2, 0.32, 64, 200]} />
        <meshStandardMaterial
          color="#d4a72c"
          metalness={1}
          roughness={0.22}
        />
      </mesh>

      {/* aro central elevado (estilo meia-lua / solitário) */}
      <group ref={inner}>
        <mesh position={[0, 0, 0]} castShadow>
          <torusGeometry args={[1.2, 0.06, 32, 160]} />
          <meshStandardMaterial
            color="#f0c651"
            metalness={1}
            roughness={0.15}
          />
        </mesh>

        {/* pedras cravejadas ao redor */}
        {stones.map((s, i) => (
          <mesh
            key={i}
            position={s.pos}
            rotation={s.rot as [number, number, number]}
            castShadow
          >
            <cylinderGeometry args={[0.07, 0.085, 0.18, 8]} />
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={0.1}
              roughness={0.05}
              transmission={0.92}
              ior={2.4}
              thickness={0.5}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>
        ))}
      </group>

      {/* pedra central maior (solitário) */}
      <mesh position={[1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <octahedronGeometry args={[0.22, 0]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.05}
          roughness={0.02}
          transmission={0.95}
          ior={2.6}
          thickness={1.2}
          clearcoat={1}
          clearcoatRoughness={0.02}
          attenuationColor="#fff8e7"
          attenuationDistance={1.5}
        />
      </mesh>
    </group>
  );
}

/**
 * Loader simples enquanto o 3D monta
 */
function SceneLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-gold-300">
        <div className="h-10 w-10 rounded-full border-2 border-gold-400/30 border-t-gold-400 animate-spin" />
        <p className="text-[10px] uppercase tracking-widest">
          Preparando a peça...
        </p>
      </div>
    </div>
  );
}

/**
 * Setup de luzes cinematográficas + Lightformers para reflexos
 * (substitui o Environment preset que dependia de fetch externo)
 */
function CinematicLights() {
  return (
    <>
      {/* ambiente base */}
      <ambientLight intensity={0.45} color="#fdf3d8" />

      {/* key light — luz principal quente vindo de cima */}
      <directionalLight
        position={[5, 6, 4]}
        intensity={2.2}
        color="#fff5d6"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* rim light — luz de contorno fria do outro lado */}
      <directionalLight
        position={[-4, 3, -2]}
        intensity={1.1}
        color="#ffd9a0"
      />

      {/* fill light — preenche sombras */}
      <directionalLight
        position={[0, -2, 4]}
        intensity={0.6}
        color="#ffe9b5"
      />

      {/* accent point lights — pontos de brilho quente */}
      <pointLight position={[0, 0, 4]} intensity={1.6} color="#ffd97a" />
      <pointLight position={[0, -3, 2]} intensity={0.8} color="#9a3527" />
      <pointLight position={[3, 2, 0]} intensity={1.0} color="#ffe6a8" />
      <pointLight position={[-3, -1, 1]} intensity={0.7} color="#d4a72c" />

      {/* Lightformers — geram reflexos especulares sem precisar de HDR externo */}
      <Lightformer
        form="ring"
        intensity={3.5}
        position={[0, 3, 2]}
        scale={[4, 4, 1]}
        color="#fff5d6"
      />
      <Lightformer
        form="rect"
        intensity={2.0}
        position={[3, 1, 3]}
        rotation={[0, -Math.PI / 4, 0]}
        scale={[2, 4, 1]}
        color="#ffe6a8"
      />
      <Lightformer
        form="rect"
        intensity={1.5}
        position={[-3, 1, 3]}
        rotation={[0, Math.PI / 4, 0]}
        scale={[2, 4, 1]}
        color="#d4a72c"
      />
      <Lightformer
        form="circle"
        intensity={2.5}
        position={[0, -2, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[3, 3, 1]}
        color="#ffb84d"
      />
    </>
  );
}

/**
 * Wrapper que detecta se o usuário está arrastando (mouse/touch)
 */
function Stage({ onDragChange }: { onDragChange: (v: boolean) => void }) {
  const reduced = useReducedMotion();

  return (
    <>
      <Float
        speed={reduced ? 0 : 1.4}
        rotationIntensity={reduced ? 0 : 0.25}
        floatIntensity={reduced ? 0 : 0.5}
      >
        <GoldRing drag={false} />
      </Float>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.7}
        rotateSpeed={0.8}
        onStart={() => onDragChange(true)}
        onEnd={() => onDragChange(false)}
      />
    </>
  );
}

export function Ring3D() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section
      id="anel-3d"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-[#150706]" />
      {/* vinhetas de iluminação */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-carmesim-700/25 blur-[160px] -z-10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[300px] w-[500px] rounded-full bg-gold-700/15 blur-[140px] -z-10" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.05] mix-blend-overlay" />

      <div className="container-carmesim">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* texto à esquerda */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <FadeIn>
              <p className="text-eyebrow">Experiência interativa</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="heading-section mt-4 text-balance">
                Cada detalhe importa. Descubra a beleza por{" "}
                <span className="italic text-gold-300">todos os ângulos</span>.
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="divider-gold mt-6 !ml-0" />
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="body-elegant mt-7">
                Gire, arraste e aproxime-se. Esta joia é um convite a olhar com
                calma — para perceber os acabamentos, os reflexos, o trabalho
                manual que existe em cada linha.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full border border-gold-400/40 flex items-center justify-center">
                    <Hand className="h-3.5 w-3.5 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-sm text-cream font-medium">
                      Arraste para girar
                    </p>
                    <p className="text-xs text-cream/60 mt-0.5">
                      No celular, use o toque. No desktop, clique e arraste.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full border border-gold-400/40 flex items-center justify-center">
                    <RotateCw className="h-3.5 w-3.5 text-gold-300" />
                  </div>
                  <div>
                    <p className="text-sm text-cream font-medium">
                      Rotação automática
                    </p>
                    <p className="text-xs text-cream/60 mt-0.5">
                      A peça se apresenta sozinha quando você não interage.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* canvas 3D à direita */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <FadeIn delay={0.2}>
              <div className="relative aspect-square w-full max-w-[640px] mx-auto">
                {/* moldura decorativa */}
                <div className="absolute -inset-2 border border-gold-400/15 rounded-sm" />
                <div className="absolute -inset-5 border border-gold-400/5 rounded-sm hidden sm:block" />

                {/* glow de fundo */}
                <div className="absolute inset-10 rounded-full bg-gradient-radial from-gold-500/20 via-carmesim-700/15 to-transparent blur-2xl" />

                {/* canvas */}
                <div
                  className="relative h-full w-full overflow-hidden three-canvas"
                  onPointerDown={() => setDragging(true)}
                  onPointerUp={() => setDragging(false)}
                  onPointerLeave={() => setDragging(false)}
                  onPointerCancel={() => setDragging(false)}
                >
                  {mounted ? (
                    <Canvas
                      shadows
                      dpr={isMobile ? [1, 1.5] : [1, 2]}
                      camera={{ position: [0, 0, 5.2], fov: 38 }}
                      gl={{ antialias: true, alpha: true }}
                    >
                      <Suspense fallback={null}>
                        {/* iluminação cinematográfica local (sem fetch externo) */}
                        <CinematicLights />

                        <Stage onDragChange={setDragging} />

                        {/* sombra suave de contato */}
                        <ContactShadows
                          position={[0, -1.7, 0]}
                          opacity={0.55}
                          scale={6}
                          blur={2.5}
                          far={4}
                          color="#000000"
                        />
                      </Suspense>
                    </Canvas>
                  ) : (
                    <SceneLoader />
                  )}

                  {/* label "360° interativo" */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-wine-dark/70 backdrop-blur-sm border border-gold-400/30 pointer-events-none"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        dragging ? "bg-carmesim-300" : "bg-gold-400"
                      } animate-pulse`}
                    />
                    <span className="text-[10px] uppercase tracking-widest text-gold-200">
                      {dragging ? "Girando..." : "360° interativo"}
                    </span>
                  </motion.div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
