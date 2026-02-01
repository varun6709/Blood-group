const API_URL = 'http://localhost/blood-group-system/blood-api';

export const api = {
  // Get all persons
  getAllPersons: async () => {
    try {
      const response = await fetch(`${API_URL}/persons.php`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching persons:', error);
      throw error;
    }
  },

  // Create new person
  createPerson: async (personData) => {
    try {
      const response = await fetch(`${API_URL}/create.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(personData)
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating person:', error);
      throw error;
    }
  },

  // Update person
  updatePerson: async (id, personData) => {
    try {
      const response = await fetch(`${API_URL}/update.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...personData, id })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error updating person:', error);
      throw error;
    }
  },

  // Delete person
  deletePerson: async (id) => {
    try {
      const response = await fetch(`${API_URL}/delete.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error deleting person:', error);
      throw error;
    }
  }
};