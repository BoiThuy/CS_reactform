import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, updateStudent } from '../redux/studentSlice';
import '../App.css';


export default function StudentForm() {
  const dispatch = useDispatch();
  const editing = useSelector(state => state.students.editing);
  const list = useSelector(state => state.students.list);

  const [form, setForm] = useState({ id: '', name: '', phone: '', email: '' });

  useEffect(() => {
    if (editing) {
      const student = list.find(s => s.id === editing);
      if (student) setForm(student);
    }
  }, [editing, list]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.id || !form.name || !form.phone || !form.email) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return false;
    }
    if (!/^\d+$/.test(form.phone)) {
      alert("SĐT phải là số!");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      alert("Email không hợp lệ!");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editing) {
      dispatch(updateStudent(form));
    } else {
      dispatch(addStudent(form));
    }
    setForm({ id: '', name: '', phone: '', email: '' });
  };

  return (
    <div className="p-4 border rounded bg-light">
      <h4>Thông tin sinh viên</h4>
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
        <input name="id" placeholder="Mã SV" value={form.id} onChange={handleChange} />
        <input name="name" placeholder="Họ tên" value={form.name} onChange={handleChange} />
        <input name="phone" placeholder="Số điện thoại" value={form.phone} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <button type="submit" className="btn btn-pink">
          {editing ? "Cập nhật" : "Thêm sinh viên"}
        </button>
      </form>
    </div>
  );
}
