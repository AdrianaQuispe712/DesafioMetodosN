import { useState } from 'react';
import { Calculator } from 'lucide-react';
import ExerciseSolver from './components/ExerciseSolver';

function App() {
  const [selectedExercise, setSelectedExercise] = useState<number>(1);

  const exercises = [
    {
      id: 1,
      title: 'Ejercicio 1',
      equation: 'x³ - e^(0.8x) = 20',
      description: 'Determine las dos soluciones de la ecuación x³ - e^(0.8x) = 20 entre x=0 y x=8',
    },
    {
      id: 2,
      title: 'Ejercicio 2',
      equation: '3sin(0.5x) - 0.5x + 2 = 0',
      description: 'Determine la solución de la ecuación 3sin(0.5x) - 0.5x + 2 = 0',
    },
    {
      id: 3,
      title: 'Ejercicio 3',
      equation: 'x³ - x²e^(-0.5x) - 3x = -1',
      description: 'Determine las tres raíces de la ecuación x³ - x²e^(-0.5x) - 3x = -1',
    },
    {
      id: 4,
      title: 'Ejercicio 4',
      equation: 'cos²x - 0.5xe^(0.3x) + 5 = 0',
      description: 'Determine las raíces positivas de la ecuación cos²x - 0.5xe^(0.3x) + 5 = 0',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calculator className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-slate-800">
              Análisis Numérico
            </h1>
          </div>
          <p className="text-slate-600 text-lg">
            Métodos de Bisección, Newton-Raphson y Secante
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {exercises.map((exercise) => (
            <button
              key={exercise.id}
              onClick={() => setSelectedExercise(exercise.id)}
              className={`p-6 rounded-xl transition-all duration-300 text-left ${
                selectedExercise === exercise.id
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-700 hover:shadow-md hover:scale-102'
              }`}
            >
              <h3 className="font-bold text-lg mb-2">{exercise.title}</h3>
              <p className={`text-sm ${selectedExercise === exercise.id ? 'text-blue-100' : 'text-slate-500'}`}>
                {exercise.equation}
              </p>
            </button>
          ))}
        </div>

        <ExerciseSolver exerciseId={selectedExercise} />
      </div>
    </div>
  );
}

export default App;
