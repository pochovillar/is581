'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Person = {
  id?: number;
  name: string;
  favorite_color: string;
};

export default function Home() {
  const [people, setPeople] = useState<Person[]>([]);
  const [name, setName] = useState('');
  const [color, setColor] = useState('');

  useEffect(() => {
    fetchPeople();
  }, []);

  async function fetchPeople() {
    const { data, error } = await supabase.from('thePeople').select('*');
    if (error) {
      console.error('Error fetching data:', error);
    } else {
      setPeople(data || []);
    }
  }

  async function addPerson() {
    if (!name || !color) return;

    const { error } = await supabase
      .from('thePeople')
      .insert([{ name, favorite_color: color }]);

    if (error) {
      console.error('Error inserting data:', error);
    } else {
      setName('');
      setColor('');
      fetchPeople();
    }
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center">
      <div className="w-full max-w-xl p-6 bg-slate-800 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4">Favorite Colors 🎨</h1>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            className="border border-slate-600 bg-slate-900 text-slate-100 p-2 rounded flex-1"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="border border-slate-600 bg-slate-900 text-slate-100 p-2 rounded flex-1"
            placeholder="Favorite color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <button
            onClick={addPerson}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded font-medium"
          >
            Add
          </button>
        </div>

        <ul className="list-disc ml-6 space-y-1">
          {people.map((p) => (
            <li key={p.id} className="text-sm">
              <span className="font-semibold">{p.name}</span> — {p.favorite_color}
            </li>
          ))}
        </ul>

        {people.length === 0 && (
          <p className="text-sm text-slate-400 mt-2">
            No people yet. Add someone above!
          </p>
        )}
      </div>
    </main>
  );
}
