import React, { useState } from 'react';

/**
 * Props Drilling adalah istilah dalam React di mana data (props) dilewatkan
 * dari komponen level atas (Grandparent) ke komponen level bawah (Grandchild)
 * melalui komponen-komponen perantara (Parent, Child) yang sebenarnya 
 * tidak membutuhkan data tersebut.
 */

// Komponen paling bawah yang akan menggunakan data
const Grandchild = ({ user }: { user: string }) => {
  return (
    <div className="p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl mt-4">
      <h4 className="text-xl font-semibold text-emerald-400">Grandchild Component</h4>
      <p className="text-gray-300">Data yang diterima dari kakek: <span className="text-white font-bold">{user}</span></p>
    </div>
  );
};

// Komponen perantara 2
const Child = ({ user }: { user: string }) => {
  return (
    <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-2xl mt-4">
      <h3 className="text-2xl font-bold text-blue-400">Child Component</h3>
      <p className="text-gray-400 italic text-sm mb-2">"Saya hanya mengoper data, tidak menggunakannya..."</p>
      <Grandchild user={user} />
    </div>
  );
};

// Komponen perantara 1
const Parent = ({ user }: { user: string }) => {
  return (
    <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-3xl mt-4">
      <h2 className="text-3xl font-black text-indigo-400 underline decoration-indigo-500/30 underline-offset-8">Parent Component</h2>
      <p className="text-gray-400 italic text-sm mb-4 mt-2">"Saya juga hanya kurir data..."</p>
      <Child user={user} />
    </div>
  );
};

// Komponen paling atas (Source of Truth)
const PropsDrillingExample = () => {
  const [user, setUser] = useState("Antigravity AI");

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 p-10 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <h1 className="text-5xl font-black tracking-tighter mb-4 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Contoh Props Drilling
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Perhatikan bagaimana data <code className="text-blue-300 bg-blue-900/30 px-2 py-1 rounded">user</code> dilewatkan dari 
            <span className="text-white font-medium"> Grandparent (PropDrillingExample)</span> ke 
            <span className="text-white font-medium"> Parent</span>, lalu ke 
            <span className="text-white font-medium"> Child</span>, dan akhirnya sampai ke 
            <span className="text-white font-medium"> Grandchild</span>.
          </p>
        </header>

        <div className="space-y-4">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 mb-8 shadow-2xl">
            <label className="block text-sm font-medium text-slate-400 mb-2 uppercase tracking-widest">Update Data di Grandparent:</label>
            <input 
              type="text" 
              value={user} 
              onChange={(e) => setUser(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-blue-400"
            />
          </div>

          <div className="relative">
            <div className="absolute left-1/2 -top-4 w-px h-8 bg-gradient-to-b from-blue-500 to-transparent"></div>
            <Parent user={user} />
          </div>
        </div>

        <div className="mt-12 p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
          <h5 className="text-amber-400 font-bold mb-2">⚠️ Mengapa ini dianggap "masalah"?</h5>
          <p className="text-slate-300 text-sm leading-relaxed">
            Jika struktur aplikasi semakin dalam (misal 10 level), komponen di tengah-tengah akan menjadi sangat berantakan karena harus menerima dan meneruskan props yang tidak mereka gunakan. 
            Solusinya? Gunakan <span className="text-white font-bold">React Context</span> atau state management seperti <span className="text-white font-bold">Redux/Zustand</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PropsDrillingExample;
