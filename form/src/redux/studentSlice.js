import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
  name: "students",
  initialState: {
    list: [],
    search: "",
    editingId: null
  },
  reducers: {
    addStudent: (state, action) => {
      const exist = state.list.some(s => s.id === action.payload.id);
      if (!exist) {
        state.list.push(action.payload);
      } else {
        alert(" MSSV đã tồn tại, vui lòng nhập MSSV khác!");
      }
    },
    deleteStudent: (state, action) => {
      state.list = state.list.filter(s => s.id !== action.payload);
    },
    updateStudent: (state, action) => {
      const index = state.list.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    setEditing: (state, action) => {
      state.editingId = action.payload;
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    }
  }
});

export const { addStudent, deleteStudent, updateStudent, setEditing, setSearch } = studentSlice.actions;
export default studentSlice.reducer;
