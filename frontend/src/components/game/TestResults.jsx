import React, { useState } from 'react';
import { CheckCircle, XCircle, ChevronDown, ChevronRight, Terminal } from 'lucide-react';

export default function TestResults({ results, passed, total }) {
  const [expanded, setExpanded] = useState(null);

  if (!results?.length) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white">Test Results</h3>
        <span className={`text-sm font-bold ${passed === total ? 'text-green-400' : 'text-red-400'}`}>
          {passed}/{total} passed
        </span>
      </div>

      {/* Overall bar */}
      <div className="h-1.5 bg-navy-700 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${passed === total ? 'bg-green-500' : 'bg-red-500'}`}
          style={{ width: `${(passed / total) * 100}%` }} />
      </div>

      {results.map((r, i) => (
        <div key={i} className={`border rounded-lg overflow-hidden ${r.passed ? 'border-green-800' : 'border-red-800'}`}>
          <button className={`w-full flex items-center justify-between px-3 py-2 text-sm ${r.passed ? 'bg-green-950/30' : 'bg-red-950/30'}`}
            onClick={() => setExpanded(expanded === i ? null : i)}>
            <div className="flex items-center gap-2">
              {r.passed
                ? <CheckCircle className="w-4 h-4 text-green-400" />
                : <XCircle className="w-4 h-4 text-red-400" />}
              <span className={r.passed ? 'text-green-300' : 'text-red-300'}>
                Test Case {i + 1}: {r.passed ? 'PASSED' : 'FAILED'}
              </span>
            </div>
            {!r.passed && (
              expanded === i
                ? <ChevronDown className="w-4 h-4 text-gray-400" />
                : <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
          </button>

          {!r.passed && expanded === i && (
            <div className="px-3 pb-3 space-y-2 bg-navy-800">
              {r.error ? (
                <div>
                  <div className="flex items-center gap-1 text-xs text-red-400 mt-2 mb-1">
                    <Terminal className="w-3 h-3" /> Error
                  </div>
                  <pre className="text-xs text-red-300 bg-red-950/30 rounded p-2 overflow-x-auto whitespace-pre-wrap font-mono">{r.error}</pre>
                </div>
              ) : (
                <>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Expected:</div>
                    <pre className="text-xs text-green-300 bg-green-950/20 rounded p-2 overflow-x-auto font-mono">{r.expected}</pre>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Got:</div>
                    <pre className="text-xs text-red-300 bg-red-950/20 rounded p-2 overflow-x-auto font-mono">{r.output || '(empty)'}</pre>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
