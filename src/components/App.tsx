import { useState, useEffect } from 'react';
import { useLanes } from '../hooks/useLanes';
import Lane from './Lane';
import AddLaneModal from './AddLaneModal';

export default function App() {
  const { lanes, addLane, removeLane } = useLanes();
  const [showModal, setShowModal] = useState(false);
  const [activeLaneId, setActiveLaneId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeLaneId && lanes.length > 0) {
      setActiveLaneId(lanes[0].id);
    }
  }, [lanes]);

  const activeLane = lanes.find((l) => l.id === activeLaneId);

  function handleDelete(id: string) {
    removeLane(id);
    const remaining = lanes.filter((l) => l.id !== id);
    setActiveLaneId(remaining[0]?.id ?? null);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
   
      <header className="flex items-center px-6 py-3 bg-gray-900 border-b border-gray-800 shadow-md">
        <div className="flex items-center gap-2 text-lg font-bold text-orange-400">
          <span>📡</span>
          <span>Reddit Lanes</span>
        </div>
        <div className="flex-1" />
        <button
          className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-1.5 rounded-md transition"
          onClick={() => setShowModal(true)}
        >
          + Add lane
        </button>
      </header>

    
      {lanes.length > 0 && (
        <div className="flex gap-1 px-4 pt-3 bg-gray-900 border-b border-gray-800 overflow-x-auto">
          {lanes.map((lane) => (
            <button
              key={lane.id}
              onClick={() => setActiveLaneId(lane.id)}
              className={`px-4 py-1.5 text-sm rounded-t-md font-medium transition whitespace-nowrap
                ${activeLaneId === lane.id
                  ? 'bg-gray-950 text-orange-400 border border-b-0 border-gray-700'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
            >
              r/{lane.name}
            </button>
          ))}
        </div>
      )}

      <main className="flex-1 p-6">
        {lanes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-gray-500 mt-32">
            <p className="text-lg">No lanes yet.</p>
            <button
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-5 py-2 rounded-md transition"
              onClick={() => setShowModal(true)}
            >
              Add your first subreddit
            </button>
          </div>
        ) : activeLane ? (
          <Lane
            key={activeLane.id}
            id={activeLane.id}
            name={activeLane.name}
            onDelete={handleDelete}
          />
        ) : null}
      </main>

      {showModal && (
        <AddLaneModal onAdd={addLane} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}