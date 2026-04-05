export default function Result({ data }) {
    return (
      <div className="mt-6 p-4 border rounded">
        
        {/* Title */}
        {data.title && (
          <h2 className="text-xl font-semibold mb-2">
            {data.title}
          </h2>
        )}
  
        {/* Summary */}
        <div className="mb-4">
          <h3 className="font-bold">Summary:</h3>
          <p className="whitespace-pre-line">{data.summary}</p>
        </div>
  
        {/* Transcript */}
        {data.transcript && (
          <div>
            <h3 className="font-bold">Transcript:</h3>
            <p className="max-h-60 overflow-y-auto text-sm whitespace-pre-line">
              {data.transcript}
            </p>
          </div>
        )}
      </div>
    );
  }