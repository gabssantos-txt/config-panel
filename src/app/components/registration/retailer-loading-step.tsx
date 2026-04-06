export function RetailerLoadingStep() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">Preparing configuration</h1>
        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-black rounded-full transition-all duration-1000" 
            style={{ 
              width: '0%',
              animation: 'loading 2s ease-in-out forwards'
            }}
          ></div>
        </div>
      </div>
      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}