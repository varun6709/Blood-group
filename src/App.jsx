import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import PersonForm from './components/PersonForm';
import PersonTable from './components/PersonTable';
import LoadingSpinner from './components/LoadingSpinner';
import { api } from './services/api';

const App = () => {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    weight: '',
    bloodGroup: 'A+'
  });

  useEffect(() => {
    fetchPersons();
  }, []);

  const fetchPersons = async () => {
    setLoading(true);
    try {
      const data = await api.getAllPersons();
      setPersons(data);
    } catch (error) {
      alert('Error fetching data. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await api.updatePerson(editingId, formData);
        alert('Person updated successfully!');
      } else {
        await api.createPerson(formData);
        alert('Person added successfully!');
      }
      
      fetchPersons();
      resetForm();
    } catch (error) {
      alert('Error saving data. Please try again.');
    }
  };

  const handleEdit = (person) => {
    setFormData({
      name: person.name,
      age: person.age,
      weight: person.weight,
      bloodGroup: person.bloodGroup
    });
    setEditingId(person.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.deletePerson(id);
        alert('Person deleted successfully!');
        fetchPersons();
      } catch (error) {
        alert('Error deleting data. Please try again.');
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: '', age: '', weight: '', bloodGroup: 'A+' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-6xl w-full mx-auto px-6 py-8">
        {/* Add Person Button */}
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Manage Blood Donors</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition shadow-lg hover:shadow-xl"
          >
            {showForm ? <X size={20} /> : <Plus size={20} />}
            {showForm ? 'Cancel' : 'Add Person'}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <PersonForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            editingId={editingId}
          />
        )}

        {/* Table */}
        {loading ? (
          <LoadingSpinner />
        ) : (
          <PersonTable
            persons={persons}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;