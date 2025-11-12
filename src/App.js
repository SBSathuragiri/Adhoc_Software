import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    depertment: "",
    city: "",
  });

  const [selectedColor, setSelectedColor] = useState("#000000"); 
  const [record, setRecord] = useState([]);
  const [edit, setEdit] = useState(null);

  useEffect(() => {
    localStorage.setItem('records', JSON.stringify(record));
  }, [record]);

  useEffect(() => {
    const getRecords = JSON.parse(localStorage.getItem('records'));
    if (getRecords) {
      setRecord(getRecords);
    }
  }, []);

  const formsubmit = (e) => {
    e.preventDefault();
    setRecord([...record, { ...formData, color: "transparent" }]); 
    setFormData({ name: "", email: "", depertment: "", city: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (edit !== null) {
      const updatedRecords = [...record];
      updatedRecords[edit] = { ...updatedRecords[edit], [name]: value };
      setRecord(updatedRecords);
    }
  };

  const deletetable = (index) => {
    const newRecords = record.filter((_, i) => i !== index);
    setRecord(newRecords);
  };

  const pickColour = (index) => {
    const newRecords = [...record];
    newRecords[index].color = selectedColor; 
    setRecord(newRecords);
  };

  const edittext = (index) => {
    const userToEdit = record[index];
    setFormData({
      name: userToEdit.name,
      email: userToEdit.email,
      depertment: userToEdit.depertment,
      city: userToEdit.city
    });
    deletetable(index);
  };

  return (
    <div className="App">
      <form className='form-class' onSubmit={formsubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <input
          type="text"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          type="text"
          name="depertment"
          value={formData.depertment}
          onChange={handleChange}
          placeholder="Department"
          required
        />
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="City"
          required
        />
        <input
          type="color"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <table className='table-class'>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>City</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {record.map((user, index) => (
            <tr
              key={index}
              style={{
                backgroundColor: user.color || "transparent"
              }}
            >
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.depertment}</td>
              <td>{user.city}</td>
              <td style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => deletetable(index)}>Delete</button>
                <button onClick={() => pickColour(index)}>Pick</button>
                <button onClick={() => edittext(index)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
