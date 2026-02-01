import React from 'react';
import { Edit2, Trash2, Users } from 'lucide-react';

const PersonTable = ({ persons, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-red-600 to-pink-600 px-6 py-4">
        <div className="flex items-center gap-2 text-white">
          <Users size={24} />
          <h2 className="text-xl font-semibold">Registered Persons ({persons.length})</h2>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-red-50 border-b border-red-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Age</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Weight (kg)</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Blood Group</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {persons.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <Users size={48} />
                    <p className="text-lg">No records found</p>
                    <p className="text-sm">Click "Add Person" to create a new record</p>
                  </div>
                </td>
              </tr>
            ) : (
              persons.map((person, index) => (
                <tr 
                  key={person.id} 
                  className={`border-b hover:bg-red-50 transition ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <td className="px-6 py-4 text-sm text-gray-600">{person.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">{person.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{person.age}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{person.weight}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center justify-center bg-red-100 text-red-800 px-4 py-1 rounded-full font-semibold text-sm">
                      {person.bloodGroup}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => onEdit(person)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => onDelete(person.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PersonTable;