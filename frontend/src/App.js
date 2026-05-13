import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:8000/trees";

const TagView = ({ node, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isEditingName, setIsEditingName] = useState(false);

  const addChild = () => {
    const updatedNode = { ...node };
    if (updatedNode.data !== undefined) delete updatedNode.data;
    const newChild = { name: 'New Child', data: 'Data' };
    updatedNode.children = updatedNode.children ? [...updatedNode.children, newChild] : [newChild];
    onUpdate(updatedNode);
  };

  return (
    <div className="mt-6 border-2 border-blue-300 p-4 bg-white shadow-sm">
      {/* Blue Header Bar */}
      <div className="flex items-center gap-6 bg-[#6eb4f7] text-white p-4 rounded-md border-2 border-blue-400">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="w-16 h-14 flex items-center justify-center font-mono text-3xl bg-gray-100 text-gray-700 border-2 border-gray-400 rounded shadow hover:bg-gray-200"
        >
          {isOpen ? 'v' : '>'}
        </button>
        
        <div className="flex-grow">
          {isEditingName ? (
            <input 
              autoFocus
              className="text-black px-4 py-3 rounded outline-none w-96 text-2xl border-2 border-blue-600"
              defaultValue={node.name}
              onKeyDown={(e) => { 
                if(e.key === 'Enter') { 
                  onUpdate({...node, name: e.target.value}); 
                  setIsEditingName(false); 
                } 
              }}
              onBlur={() => setIsEditingName(false)}
            />
          ) : (
            <span 
              onClick={() => setIsEditingName(true)} 
              className="cursor-pointer font-bold text-slate-800 text-3xl px-3 py-1 hover:bg-blue-500/30 rounded inline-block"
            >
              {node.name}
            </span>
          )}
        </div>

        <button 
          onClick={addChild} 
          className="bg-[#f0f0f0] text-gray-700 px-8 py-3 rounded border-2 border-gray-400 text-xl font-bold hover:bg-white active:scale-95 shadow-sm"
        >
          Add Child
        </button>
      </div>

      {/* Children Nesting Area */}
      {isOpen && (
        <div className="ml-12 pl-6 border-l-8 border-gray-200 mt-4">
          {node.children ? (
            node.children.map((child, idx) => (
              <TagView 
                key={idx} 
                node={child} 
                onUpdate={(newChild) => {
                  const newChildren = [...node.children];
                  newChildren[idx] = newChild;
                  onUpdate({ ...node, children: newChildren });
                }} 
              />
            ))
          ) : (
            /* Data Input Field */
            <div className="mt-4 p-6 bg-gray-50 flex items-center gap-6 border-2 border-gray-200 rounded">
              <span className="text-gray-600 text-xl font-bold uppercase tracking-wider">Data</span>
              <input 
                className="border-2 border-gray-400 p-4 rounded w-full max-w-3xl text-2xl outline-none focus:border-blue-500"
                value={node.data} 
                onChange={(e) => onUpdate({ ...node, data: e.target.value })}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

function App() {
  const [trees, setTrees] = useState([]);
  const [exportData, setExportData] = useState("");

  useEffect(() => { fetchTrees(); }, []);

  const fetchTrees = async () => {
    try {
      const res = await axios.get(API_URL);
      if (res.data.length === 0) {
        setTrees([{ id: null, structure: { 
          name: 'root', 
          children: [{ name: 'child1', children: [{ name: 'child1-child1', data: 'Hello' }] }] 
        } }]);
      } else { 
        setTrees(res.data); 
      }
    } catch (e) { 
      console.error("Backend not reached."); 
    }
  };

  const handleExport = async (tree) => {
    const cleanStructure = JSON.parse(JSON.stringify(tree.structure, (key, value) => {
        if (key === 'id') return undefined;
        return value;
    }));
    setExportData(JSON.stringify(cleanStructure, null, 2));
    
    try {
      if (tree.id) { await axios.put(`${API_URL}/${tree.id}`, tree.structure); }
      else { const res = await axios.post(API_URL, tree.structure); tree.id = res.data.id; }
    } catch (e) { console.error("Save error"); }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-4 md:p-8">
      {/* Full Width Management Console Card */}
      <div className="w-full bg-white border border-gray-300 rounded-md shadow-lg min-h-[800px] flex flex-col">
        
        <div className="p-8 md:p-14 flex-grow">
          <h2 className="text-5xl font-black text-gray-800 mb-10 border-b-8 border-blue-500 pb-4 inline-block">
            Management Console
          </h2>

          {trees.map((tree, idx) => (
            <div key={idx} className="mb-6">
              <TagView 
                node={tree.structure} 
                onUpdate={(updated) => {
                  const newTrees = [...trees];
                  newTrees[idx].structure = updated;
                  setTrees(newTrees);
                }} 
              />
              <div className="mt-10">
                <button 
                  onClick={() => handleExport(tree)} 
                  className="bg-[#1a1a1a] text-white px-12 py-5 rounded font-black text-2xl hover:bg-black transition-all shadow-xl active:scale-95"
                >
                  Export
                </button>
              </div>
            </div>
          ))}

          {exportData && (
            <div className="mt-16 p-8 bg-gray-50 border-4 border-gray-200 rounded">
              <p className="text-xl font-bold text-gray-500 mb-6 uppercase tracking-widest">Live JSON Export</p>
              <pre className="text-xl font-mono bg-white p-8 border-4 border-gray-200 rounded overflow-x-auto text-blue-700 shadow-inner">
                {exportData}
              </pre>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;