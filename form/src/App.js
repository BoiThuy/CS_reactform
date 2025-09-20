import React from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  return (
    <div className="container mt-4">
      <h2>React Form - Validation</h2>
      <StudentForm />
      <SearchBar />
      <StudentTable />
    </div>
  );
}

export default App;
