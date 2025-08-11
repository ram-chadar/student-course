import { useState } from "react";
// Simple SVG icons for up/down
const ArrowUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
);
const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
);

function Student() {
  const [student, setStudents] = useState({
    rollNo: "",
    name: "",
    marks: "",
    course: "",
    status: "",
  });

  const [listOfStudents, setListOfStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setStudents((oldStudent) => ({ ...oldStudent, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (editIndex == null) {
      setListOfStudents([...listOfStudents, student]);
    } else {
      const updated = [...listOfStudents];
      updated[editIndex] = student;
      setListOfStudents(updated);
      setEditIndex(null);
    }
    reset();
  };

  const reset = () => {
    setStudents({
      rollNo: "",
      name: "",
      marks: "",
      course: "",
      status: "",
    });
  };

  const showStudent = (editIndex) => {
    setStudents(listOfStudents[editIndex]);
    setEditIndex(editIndex);
  };

  const deleteStudent = (rollNo) => {
    const updatedList = listOfStudents.filter((std) => std.rollNo !== rollNo);
    setListOfStudents(updatedList);
    if (editIndex !== null && listOfStudents[editIndex]?.rollNo === rollNo) {
      reset();
      setEditIndex(null);
    }
  };

  // Summary by allocated status (example: course allocation)
  const allocatedSummary = ["math", "science", "english", "history"].map((course) => ({
    course,
    count: listOfStudents.filter((s) => s.course === course).length,
  }));

  // Summary by status
  const statusSummary = ["completed", "ongoing", "not_started"].map((status) => ({
    status,
    count: listOfStudents.filter((s) => s.status === status).length,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 py-10 flex flex-col items-center relative">
      {/* Scroll Buttons */}
      {/* To Top: bottom right */}
      <button
        className="fixed bottom-4 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition z-50 flex items-center gap-2"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to Top"
      >
        <ArrowUpIcon />
        
      </button>
      {/* To Bottom: top right */}
      <button
        className="fixed top-12 right-8 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition z-50 flex items-center gap-2"
        onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
        aria-label="Scroll to Bottom"
      >
        <ArrowDownIcon />
        
      </button>

      <div className="w-full max-w-6xl">
        {/* First Row: 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Summary by Allocated Status */}
          <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center col-span-1">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Summary by Course</h3>
            <div className="flex flex-col gap-2 w-full">
              {allocatedSummary.map((c) => (
                <div key={c.course} className="px-4 py-2 rounded-lg font-semibold bg-blue-50 text-blue-700 flex justify-between">
                  <span className="capitalize">{c.course}</span>
                  <span>{c.count}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Form (2x space) */}
          <div className="bg-white p-6 rounded-xl shadow col-span-2">
            <h2 className="text-xl font-bold mb-4 text-blue-700 text-center">Student Form</h2>
            <form onSubmit={submitHandler}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Roll No</label>
                  <input
                    type="text"
                    name="rollNo"
                    value={student.rollNo}
                    onChange={inputHandler}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter Roll No"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={student.name}
                    onChange={inputHandler}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter Name"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Marks</label>
                  <input
                    type="number"
                    name="marks"
                    value={student.marks}
                    onChange={inputHandler}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter Marks"
                    min={0}
                    max={100}
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Course</label>
                  <select
                    name="course"
                    value={student.course}
                    onChange={inputHandler}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  >
                    <option value="">Select Course</option>
                    <option value="math">Math</option>
                    <option value="science">Science</option>
                    <option value="english">English</option>
                    <option value="history">History</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-2 font-semibold text-gray-700">Course Status</label>
                  <select
                    name="status"
                    value={student.status}
                    onChange={inputHandler}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="completed">Completed</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="not_started">Not Started</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 mt-6 justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  {editIndex === null ? "Add" : "Update"}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
          {/* Summary by Status */}
          <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center col-span-1">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Summary by Status</h3>
            <div className="flex flex-col gap-2 w-full">
              {statusSummary.map((s) => (
                <div
                  key={s.status}
                  className={`px-4 py-2 rounded-lg font-semibold flex justify-between ${
                    s.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : s.status === "ongoing"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  <span>{s.status.replace("_", " ")}</span>
                  <span>{s.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Second Row: Table */}
        <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
          <h3 className="text-xl font-bold text-gray-700 mb-4">Student List</h3>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-blue-50">
                <th className="py-2 px-4 border-b text-left">Roll No</th>
                <th className="py-2 px-4 border-b text-left">Name</th>
                <th className="py-2 px-4 border-b text-left">Marks</th>
                <th className="py-2 px-4 border-b text-left">Course</th>
                <th className="py-2 px-4 border-b text-left">Status</th>
                <th className="py-2 px-4 border-b text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {listOfStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-4 text-center text-gray-500">
                    No students added yet.
                  </td>
                </tr>
              ) : (
                listOfStudents.map((std, index) => (
                  <tr key={std.rollNo} className="hover:bg-blue-50 transition">
                    <td className="py-2 px-4 border-b">{std.rollNo}</td>
                    <td className="py-2 px-4 border-b">{std.name}</td>
                    <td className="py-2 px-4 border-b">{std.marks}</td>
                    <td className="py-2 px-4 border-b capitalize">{std.course}</td>
                    <td className="py-2 px-4 border-b capitalize">{std.status.replace("_", " ")}</td>
                    <td className="py-2 px-4 border-b">
                      <button
                        onClick={() => showStudent(index)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg mr-2 hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteStudent(std.rollNo)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Student;
