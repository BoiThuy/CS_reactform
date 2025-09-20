import React from 'react';
import { useDispatch } from 'react-redux';
import { setSearch } from '../redux/studentSlice';

export default function SearchBar() {
  const dispatch = useDispatch();
  return (
    <input
      type="text"
      className="form-control mt-3"
      placeholder="Tìm kiếm sinh viên..."
      onChange={(e) => dispatch(setSearch(e.target.value))}
    />
  );
}
