import { useEffect, useRef } from 'react';
import { getExerciseConfig } from '../utils/exercises';

interface FunctionPlotProps {
  exerciseId: number;
  roots: any[];
}

export default function FunctionPlot({ exerciseId, roots }: FunctionPlotProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const config = getExerciseConfig(exerciseId);
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    const xMin = config.plotRange[0];
    const xMax = config.plotRange[1];
    const xRange = xMax - xMin;
    const points = 500;

    let yMin = Infinity;
    let yMax = -Infinity;
    const plotPoints: { x: number; y: number }[] = [];

    for (let i = 0; i <= points; i++) {
      const x = xMin + (i / points) * xRange;
      const y = config.f(x);
      if (isFinite(y) && Math.abs(y) < 1000) {
        plotPoints.push({ x, y });
        yMin = Math.min(yMin, y);
        yMax = Math.max(yMax, y);
      }
    }

    const yRange = yMax - yMin || 1;
    const yPadding = yRange * 0.1;
    yMin -= yPadding;
    yMax += yPadding;

    const scaleX = (x: number) => padding + ((x - xMin) / xRange) * (width - 2 * padding);
    const scaleY = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = scaleX(xMin + (i / 10) * xRange);
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();

      const y = scaleY(yMin + (i / 10) * (yMax - yMin));
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    const zeroY = scaleY(0);
    ctx.beginPath();
    ctx.moveTo(padding, zeroY);
    ctx.lineTo(width - padding, zeroY);
    ctx.stroke();

    const zeroX = scaleX(0);
    if (zeroX >= padding && zeroX <= width - padding) {
      ctx.beginPath();
      ctx.moveTo(zeroX, padding);
      ctx.lineTo(zeroX, height - padding);
      ctx.stroke();
    }

    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    let started = false;
    for (const point of plotPoints) {
      const px = scaleX(point.x);
      const py = scaleY(point.y);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    roots.forEach((rootData) => {
      const root = rootData.root;
      const x = scaleX(root);
      const y = scaleY(0);

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();

      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 14px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(config.equation, width / 2, 25);

    ctx.font = '12px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`x: [${xMin.toFixed(1)}, ${xMax.toFixed(1)}]`, padding, height - 10);
    ctx.textAlign = 'right';
    ctx.fillText(`y: [${yMin.toFixed(2)}, ${yMax.toFixed(2)}]`, width - padding, height - 10);

  }, [exerciseId, roots]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Gráfico de la Función
      </h2>
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="border border-slate-200 rounded-lg"
        />
      </div>
    </div>
  );
}
