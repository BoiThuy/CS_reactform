import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteStudent, setEditing } from '../redux/studentSlice';
import 'bootstrap-icons/font/bootstrap-icons.css';


export default function StudentTable() {
    const dispatch = useDispatch();
    const { list, search } = useSelector(state => state.students);

    const filtered = list.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.id.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <table className="table mt-3">
            <thead>
                <tr>
                    <th>Mã SV</th>
                    <th>Họ tên</th>
                    <th>SĐT</th>
                    <th>Email</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                {filtered.map(s => (
                    <tr key={s.id}>
                        <td>{s.id}</td>
                        <td>{s.name}</td>
                        <td>{s.phone}</td>
                        <td>{s.email}</td>
                        <td>
                            <button
                                className="btn btn-warning btn-sm"
                                onClick={() => dispatch(setEditing(s.id))}
                            >
                                <i className="bi bi-pencil-square"></i>
                            </button>

                            <button
                                className="btn btn-danger btn-sm ms-2"
                                onClick={() => dispatch(deleteStudent(s.id))}
                            >
                                <i className="bi bi-trash"></i>
                            </button>

                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
