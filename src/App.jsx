import { useState, useEffect } from 'react'
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Addbook from './bookstore';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import './App.css'

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const [books, addBooks] = useState([]);

  const [colDefs, setColDefs] = useState([
    { field: 'title', sortable: true, filter: true, flex: 1 },
    { field: 'author', sortable: true, filter: true, flex: 1 },
    { field: 'year', sortable: true, filter: true, flex: 1 },
    { field: 'isbn', sortable: true, filter: true, flex: 1 },
    { field: 'price', sortable: true, filter: true, flex: 1 },
    {
      headerName: '',
      field: 'id',
      width: 90,
      cellRenderer: params =>
        <IconButton onClick={() => deleteBook(params.value)} size = "small" color = "error">
          <DeleteIcon />
          </IconButton>
        }
  ]);

    useEffect(() => {
      fetchItems();
    }, [])

  const fetchItems = () => {
    fetch ('https://bookstore-dbe0b-default-rtdb.europe-west1.firebasedatabase.app/books.json')
    .then(response => response.json())
    .then(data => {
      if (!data) {
        addBooks([]);
      } else {
        addKeys(data);
      }
    })
    .catch(err => console.error('Fetch error:', err));
};

  //Add keys to the todo objects
  const addKeys = (data) => {
    const keys = Object.keys(data);
    const valueKeys = Object.values(data).map((item, index) =>
    Object.defineProperty(item, 'id', {value: keys[index]}));
    addBooks(valueKeys);
  }

/*
  const addKeys = (data) => {
  if (!data) return;
  const keys = Object.keys(data);
  const booksWithIds = Object.values(data).map((item, index) => ({
    ...item,
    id: keys[index]
  }));
  addBooks(booksWithIds);
}*/

/*
  const addKeys = (data) => {
    console.log("Raw Firebase data:", data);
  if (!data) {
    addBooks([]);
    return;
  }
  const keys = Object.keys(data);
  const values = Object.values(data);
  console.log("Values before mapping:", values);
  const booksWithIds = Object.values(data).map((item, index) => ({
    ...item,
    id: keys[index]
  }));
  console.log("Final books with ids:", booksWithIds);
  addBooks(booksWithIds);
}*/

  const addBook = (newBook) => {
    fetch('https://bookstore-dbe0b-default-rtdb.europe-west1.firebasedatabase.app/books.json',
    {
      method: 'POST',
      body: JSON.stringify(newBook)
    })
    .then(response => fetchItems())
    .catch(err => console.error(err))
  }

  const deleteBook = (id) => {
    fetch(`https://bookstore-dbe0b-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`,
      {
        method: 'DELETE',
      })
      .then(response => fetchItems())
      .catch(err => console.error(err))
  }

  return (
    <>
    <AppBar position = "static">
      <Toolbar>
        <Typography variant = "h5">
          Bookstore
        </Typography>
      </Toolbar>
    </AppBar>
    <Addbook addBook={addBook} />
    <div style = {{ height: 500, width: 1200}}>
      <AgGridReact
        rowData = { books }
        columnDefs = { colDefs }
        />
    </div>
    </>
  )
}

export default App;
