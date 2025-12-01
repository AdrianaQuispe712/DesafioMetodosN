import { useState } from 'react';
import { Play } from 'lucide-react';
import { solveExercise } from '../utils/solvers';
import ResultsTable from './ResultsTable';
import FunctionPlot from './FunctionPlot';

interface ExerciseSolverProps {
  exerciseId: number;
}

export default function ExerciseSolver({ exerciseId }: ExerciseSolverProps) {
  const [selectedMethod, setSelectedMethod] = useState<'bisection' | 'newton' | 'secant'>('bisection');
  const [results, setResults] = useState<any>(null);
  const [isComputing, setIsComputing] = useState(false);

  const methods = [
    { id: 'bisection', name: 'Bisección', color: 'bg-green-600' },
    { id: 'newton', name: 'Newton-Raphson', color: 'bg-orange-600' },
    { id: 'secant', name: 'Secante', color: 'bg-purple-600' },
  ];

  const handleSolve = () => {
    setIsComputing(true);
    setTimeout(() => {
      const result = solveExercise(exerciseId, selectedMethod);
      setResults(result);
      setIsComputing(false);
    }, 300);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Selecciona el Método de Solución
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {methods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id as any)}
              className={`p-6 rounded-xl transition-all duration-300 ${
                selectedMethod === method.id
                  ? `${method.color} text-white shadow-lg scale-105`
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <h3 className="font-bold text-lg">{method.name}</h3>
            </button>
          ))}
        </div>

        <button
          onClick={handleSolve}
          disabled={isComputing}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-5 h-5" />
          {isComputing ? 'Calculando...' : 'Resolver Ecuación'}
        </button>
      </div>

      {results && (
        <>
          <ResultsTable results={results} method={selectedMethod} />
          <FunctionPlot exerciseId={exerciseId} roots={results.roots} />
        </>
      )}
    </div>
  );
}
