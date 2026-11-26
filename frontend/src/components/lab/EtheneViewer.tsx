import { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Undo2, ZoomIn, ZoomOut, MousePointerClick } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BOND_COLOR, elementInfo, etheneAtoms, etheneBonds, type EtheneAtom } from "@/data/ethene";

const atomById = (id: string) => etheneAtoms.find((a) => a.id === id)!;
const UP = new THREE.Vector3(0, 1, 0);

function Stick({ from, to, offset = 0 }: { from: THREE.Vector3; to: THREE.Vector3; offset?: number }) {
  const { mid, quat, len } = useMemo(() => {
    const dir = to.clone().sub(from);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize());
    // offset within the molecular plane, perpendicular to the bond
    const perp = new THREE.Vector3(-dir.y, dir.x, 0).normalize().multiplyScalar(offset);
    const mid = from.clone().add(to).multiplyScalar(0.5).add(perp);
    return { mid, quat, len };
  }, [from, to, offset]);
  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[0.07, 0.07, len, 20]} />
      <meshStandardMaterial color={BOND_COLOR} roughness={0.4} metalness={0.1} />
    </mesh>
  );
}

function Molecule({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  return (
    <group>
      {etheneBonds.map((b) => {
        const f = new THREE.Vector3(...atomById(b.from).position);
        const t = new THREE.Vector3(...atomById(b.to).position);
        return b.order === 2 ? (
          <group key={b.from + b.to}>
            <Stick from={f} to={t} offset={0.11} />
            <Stick from={f} to={t} offset={-0.11} />
          </group>
        ) : (
          <Stick key={b.from + b.to} from={f} to={t} />
        );
      })}
      {etheneAtoms.map((a) => {
        const info = elementInfo[a.element];
        const isSel = selected === a.id;
        return (
          <mesh
            key={a.id}
            position={a.position}
            scale={isSel ? 1.18 : 1}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(a.id);
            }}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "")}
          >
            <sphereGeometry args={[info.radius, 32, 32]} />
            <meshStandardMaterial
              color={info.color}
              roughness={0.35}
              emissive={isSel ? BOND_COLOR : "#000000"}
              emissiveIntensity={isSel ? 0.45 : 0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function AtomDetails({ atom }: { atom: EtheneAtom | null }) {
  if (!atom) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <MousePointerClick className="size-4 shrink-0" />
        اضغط على أي ذرة في النموذج لعرض معلوماتها.
      </p>
    );
  }
  const info = elementInfo[atom.element];
  const neighbours = atom.bondedTo.map((id) => atomById(id).label).join("، ");
  const doubleBond = etheneBonds.some((b) => b.order === 2 && (b.from === atom.id || b.to === atom.id));
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
      <dt className="font-semibold">الذرة</dt>
      <dd className="font-bold text-primary">
        {info.nameAr} <span dir="ltr">({info.nameEn} · {atom.label})</span>
      </dd>
      <dt className="font-semibold">الرمز</dt>
      <dd dir="ltr" className="text-end font-bold">{atom.element}</dd>
      <dt className="font-semibold">العدد الذري</dt>
      <dd dir="ltr" className="text-end font-bold">{info.atomicNumber}</dd>
      <dt className="font-semibold">مرتبطة بـ</dt>
      <dd dir="ltr" className="text-end">{neighbours}</dd>
      <dt className="font-semibold">الروابط</dt>
      <dd className="text-end">
        {doubleBond ? "رابطة مزدوجة C=C + رابطتان أحاديتان C–H" : "رابطة أحادية C–H"}
      </dd>
    </dl>
  );
}

/** Interactive ball-and-stick ethene viewer. Browser-only: load via React.lazy behind <ClientOnly>. */
export default function EtheneViewer() {
  const controls = useRef<OrbitControlsImpl | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const zoom = (factor: number) => {
    const c = controls.current;
    if (!c) return;
    const cam = c.object;
    const offset = cam.position.clone().sub(c.target).multiplyScalar(factor);
    const d = THREE.MathUtils.clamp(offset.length(), c.minDistance, c.maxDistance);
    cam.position.copy(c.target).add(offset.setLength(d));
    c.update();
  };

  const tools = [
    { icon: ZoomIn, label: "تكبير", en: "Zoom in", run: () => zoom(0.8) },
    { icon: ZoomOut, label: "تصغير", en: "Zoom out", run: () => zoom(1.25) },
    { icon: Undo2, label: "إعادة الضبط", en: "Reset view", run: () => { controls.current?.reset(); setSelected(null); } },
  ];

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-[1fr_12rem]">
        <div
          className="placeholder-slot bg-lab-dots relative aspect-[4/3] overflow-hidden sm:aspect-video"
          data-scene-ready={ready ? "true" : undefined}
          dir="ltr"
        >
          <Canvas
            camera={{ position: [0, 0, 5.5], fov: 45 }}
            dpr={[1, 2]}
            onCreated={() => setReady(true)}
            onPointerMissed={() => setSelected(null)}
            aria-label="نموذج ثلاثي الأبعاد لجزيء الإيثين C2H4"
          >
            <ambientLight intensity={0.7} />
            <directionalLight position={[3, 4, 5]} intensity={1.6} />
            <directionalLight position={[-4, -2, -3]} intensity={0.5} />
            <Molecule selected={selected} onSelect={setSelected} />
            <OrbitControls ref={controls} makeDefault enablePan={false} minDistance={2.5} maxDistance={12} />
          </Canvas>
          <p className="pointer-events-none absolute bottom-2 start-2 rounded-md bg-surface/80 px-2 py-1 text-xs text-muted-foreground" dir="rtl">
            اسحب للتدوير · مرّر أو اقرص للتكبير
          </p>
        </div>

        <div className="rounded-xl border border-border bg-mint p-4 text-center">
          <p className="text-sm font-bold">الصيغة البنائية</p>
          <p className="text-xs text-muted-foreground" dir="ltr">Structural formula</p>
          <svg viewBox="0 0 160 110" className="mx-auto mt-3 w-full max-w-44 text-foreground" role="img" aria-label="H2C=CH2">
            <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="62" y1="51" x2="98" y2="51" />
              <line x1="62" y1="59" x2="98" y2="59" />
              <line x1="48" y1="47" x2="30" y2="25" />
              <line x1="48" y1="63" x2="30" y2="85" />
              <line x1="112" y1="47" x2="130" y2="25" />
              <line x1="112" y1="63" x2="130" y2="85" />
            </g>
            <g fill="currentColor" fontSize="18" fontWeight="700" textAnchor="middle" dominantBaseline="central">
              <text x="55" y="55">C</text><text x="105" y="55">C</text>
              <text x="22" y="16">H</text><text x="22" y="95">H</text>
              <text x="138" y="16">H</text><text x="138" y="95">H</text>
            </g>
          </svg>
          <p className="mt-2 text-lg font-bold text-primary" dir="ltr">H₂C=CH₂</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tools.map(({ icon: Icon, label, en, run }) => (
          <Button key={en} type="button" variant="soft" size="touch" onClick={run} title={`${label} (${en})`}>
            <Icon />
            {label}
          </Button>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface p-4">
        <p className="mb-2 text-sm font-bold">معلومات الذرة المحددة</p>
        <AtomDetails atom={selected ? atomById(selected) : null} />
      </div>
    </div>
  );
}
