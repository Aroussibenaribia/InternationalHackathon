import React, { useState, useRef } from 'react';

const FileUpload = ({ initialType = 'txt' }) => {
  const [type, setType] = useState(initialType);
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);

  const handleFiles = (fileList) => {
    const allowed = type === 'mp3' ? ['audio/mpeg', 'audio/mp3'] : ['text/plain'];
    const newFiles = Array.from(fileList).filter(f => allowed.includes(f.type) || f.name.endsWith(`.${type}`));
    if (newFiles.length === 0) return;
    setFiles(prev => [...prev, ...newFiles]);
  };

  const onDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
  };

  const onSelectClick = () => {
    inputRef.current?.click();
  };

  const onInputChange = (e) => {
    if (e.target.files) handleFiles(e.target.files);
    e.target.value = null;
  };

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <button
          className={`px-3 py-1 rounded ${type === 'txt' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setType('txt')}
        >
          TXT
        </button>
        <button
          className={`px-3 py-1 rounded ${type === 'mp3' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => setType('mp3')}
        >
          MP3
        </button>
      </div>

      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onClick={onSelectClick}
        className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center cursor-pointer hover:border-brand-300 transition-colors"
      >
        <input
          ref={inputRef}
          type="file"
          onChange={onInputChange}
          className="hidden"
          accept={type === 'mp3' ? '.mp3,audio/*' : '.txt,text/plain'}
          multiple
        />
        <div className="text-slate-500">
          <p className="font-medium">Drag & drop {type.toUpperCase()} files here, or click to select</p>
          <p className="text-sm mt-1">Accepted: {type === 'mp3' ? '.mp3 / audio' : '.txt'}</p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="bg-white border border-slate-100 rounded p-3">
          <h4 className="text-sm font-semibold mb-2">Selected files</h4>
          <ul className="space-y-2 text-sm">
            {files.map((f, i) => (
              <li key={i} className="flex items-center justify-between">
                <span className="truncate mr-3">{f.name}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-500">{Math.round(f.size / 1024)} KB</span>
                  <button onClick={() => removeFile(i)} className="text-xs text-red-600">Remove</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
