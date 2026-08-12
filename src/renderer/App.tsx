import { useEffect, useRef, useState } from 'react';
import { Stage, Layer, Rect, Text, Arrow } from 'react-konva';

type Shape =
  | { id: string; kind: 'rect'; x: number; y: number; w: number; h: number; fill: string }
  | { id: string; kind: 'text'; x: number; y: number; text: string }
  | { id: string; kind: 'arrow'; from: [number, number]; to: [number, number] };

export default function App() {
  const stageRef = useRef<any>(null);
  const [shapes, setShapes] = useState<Shape[]>([
    { id: 'demo-1', kind: 'rect', x: 100, y: 100, w: 160, h: 90, fill: '#7AA2F7' },
    { id: 'demo-2', kind: 'rect', x: 400, y: 220, w: 160, h: 90, fill: '#F7768E' },
    { id: 'demo-arrow', kind: 'arrow', from: [260, 145], to: [400, 265] },
    { id: 'demo-title', kind: 'text', x: 100, y: 40, text: 'AI Canvas · Day 0' },
  ]);
  const [status, setStatus] = useState('ready');

  // Konva Stage 的 wheel → camera transform(無限畫布核心)
  const onWheel = (e: any) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    if (!stage) return;
    const scaleBy = 1.05;
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();
    if (!pointer) return;
    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };
    const direction = e.evt.deltaY > 0 ? -1 : 1;
    const newScale = Math.max(0.1, Math.min(5, oldScale * (direction > 0 ? scaleBy : 1 / scaleBy)));
    stage.scale({ x: newScale, y: newScale });
    stage.position({
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    });
    stage.batchDraw();
  };

  useEffect(() => {
    setStatus(`electron ${(window as any).electronAPI?.platform ?? 'web'} · konva ready`);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ height: 44, padding: '0 12px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #292E42' } as any}>
        <strong>AI Canvas</strong>
        <span style={{ opacity: 0.6, fontSize: 12 }}>{status}</span>
        <span style={{ marginLeft: 'auto', opacity: 0.5, fontSize: 12 }}>Day 0 · 滾輪縮放 · 空白鍵拖曳</span>
      </div>
      {/* ponytail: WebkitAppRegion drag is set on the header via inline style cast — TS doesn't know about electron-specific CSS */}

      <div style={{ flex: 1, position: 'relative' }}>
        <Stage
          ref={stageRef}
          width={window.innerWidth}
          height={window.innerHeight - 44}
          draggable
          onWheel={onWheel}
          style={{ background: '#1A1B26' }}
        >
          <Layer>
            {shapes.map((s) => {
              if (s.kind === 'rect') return <Rect key={s.id} x={s.x} y={s.y} width={s.w} height={s.h} fill={s.fill} cornerRadius={6} />;
              if (s.kind === 'text') return <Text key={s.id} x={s.x} y={s.y} text={s.text} fontSize={20} fill='#C0CAF5' />;
              if (s.kind === 'arrow') return <Arrow key={s.id} points={[...s.from, ...s.to]} stroke='#7AA2F7' strokeWidth={2} pointerLength={8} pointerWidth={8} />;
              return null;
            })}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}
