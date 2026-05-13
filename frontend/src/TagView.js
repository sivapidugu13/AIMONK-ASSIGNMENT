import React, { useState } from 'react';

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
    <div className="ml-6 mt-4 border-l-2 border-blue-200 pl-4">
      <div className="flex items-center gap-2 bg-blue-600 text-white p-2 rounded shadow-md">
        <button onClick={() => setIsOpen(!isOpen)} className="w-6 font-bold">
          {isOpen ? 'v' : '>'}
        </button>
        {isEditingName ? (
          <input 
            autoFocus
            className="text-black px-1 rounded outline-none"
            defaultValue={node.name}
            onKeyDown={(e) => { if(e.key === 'Enter') { onUpdate({...node, name: e.target.value}); setIsEditingName(false); }}}
            onBlur={() => setIsEditingName(false)}
          />
        ) : (
          <span onClick={() => setIsEditingName(true)} className="cursor-pointer font-medium hover:underline">{node.name}</span>
        )}
        <button onClick={addChild} className="ml-auto bg-white text-blue-600 px-2 py-1 rounded text-xs font-bold hover:bg-blue-50 transition">
          Add Child
        </button>
      </div>
      {isOpen && (
        <div className="mt-2">
          {node.children ? (
            node.children.map((child, idx) => (
              <TagView key={idx} node={child} onUpdate={(newChild) => {
                const newChildren = [...node.children];
                newChildren[idx] = newChild;
                onUpdate({ ...node, children: newChildren });
              }} />
            ))
          ) : (
            <div className="p-2 bg-gray-50 border border-gray-200 rounded">
              <input 
                className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-300 outline-none"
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

export default TagView;