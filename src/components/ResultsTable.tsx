interface ResultsTableProps {
  results: any;
  method: string;
}

export default function ResultsTable({ results, method }: ResultsTableProps) {
  const getMethodName = () => {
    switch (method) {
      case 'bisection': return 'Bisección';
      case 'newton': return 'Newton-Raphson';
      case 'secant': return 'Secante';
      default: return '';
    }
  };

  const formatNumber = (num: number) => {
    if (Math.abs(num) < 0.000001) return num.toExponential(6);
    return num.toFixed(6);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Resultados - Método de {getMethodName()}
      </h2>

      {results.roots.map((rootData: any, idx: number) => (
        <div key={idx} className="mb-8">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-4">
            <h3 className="font-bold text-lg text-blue-900">
              Raíz {idx + 1}: x = {formatNumber(rootData.root)}
            </h3>
            <p className="text-blue-700 text-sm mt-1">
              Iteraciones: {rootData.iterations.length} | Error final: {formatNumber(rootData.finalError)}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Iter</th>
                  {method === 'bisection' && (
                    <>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">a</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">b</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">m</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f(a)</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f(b)</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f(m)</th>
                    </>
                  )}
                  {method === 'newton' && (
                    <>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">x_n</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f(x_n)</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f'(x_n)</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">x_n+1</th>
                    </>
                  )}
                  {method === 'secant' && (
                    <>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">x_n-1</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">x_n</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f(x_n-1)</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">f(x_n)</th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">x_n+1</th>
                    </>
                  )}
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Error</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">Tolerancia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rootData.iterations.map((iter: any, i: number) => (
                  <tr key={i} className={i === rootData.iterations.length - 1 ? 'bg-green-50' : 'hover:bg-slate-50'}>
                    <td className="px-4 py-3 font-medium">{iter.iteration}</td>
                    {method === 'bisection' && (
                      <>
                        <td className="px-4 py-3">{formatNumber(iter.a)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.b)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.m)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fa)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fb)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fm)}</td>
                      </>
                    )}
                    {method === 'newton' && (
                      <>
                        <td className="px-4 py-3">{formatNumber(iter.xn)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fxn)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fpxn)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.xn1)}</td>
                      </>
                    )}
                    {method === 'secant' && (
                      <>
                        <td className="px-4 py-3">{formatNumber(iter.xn_1)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.xn)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fxn_1)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.fxn)}</td>
                        <td className="px-4 py-3">{formatNumber(iter.xn1)}</td>
                      </>
                    )}
                    <td className="px-4 py-3">{formatNumber(iter.error)}</td>
                    <td className="px-4 py-3">{formatNumber(iter.tol)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
