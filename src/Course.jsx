

import { useState } from "react";

function Course() {
  const [course, setCourse] = useState({
    id: "",
    name: "",
    duration: 0,
  });
  const [courseList, setCourseList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setCourse((old) => ({ ...old, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (editIndex == null) {
      setCourseList([...courseList, course]);
    } else {
      const updated = [...courseList];
      updated[editIndex] = course;
      setCourseList(updated);
      setEditIndex(null);
    }
    reset();
  };

  const reset = () => {
    setCourse({ id: "", name: "", duration: "" });
  };

  const showCourse = (index) => {
    setCourse(courseList[index]);
    setEditIndex(index);
  };

  const deleteCourse = (id) => {
    const updatedList = courseList.filter((c) => c.id !== id);
    setCourseList(updatedList);
    if (editIndex !== null && courseList[editIndex]?.id === id) {
      reset();
      setEditIndex(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-6 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        {/* Form */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-4">
          <h2 className="text-3xl font-bold mb-4 text-center text-blue-700">Course Form</h2>
          <form onSubmit={submitHandler}>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Course ID</label>
                <input
                  type="text"
                  name="id"
                  value={course.id}
                  onChange={inputHandler}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter Course ID"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  value={course.name}
                  onChange={inputHandler}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter Course Name"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-700">Duration</label>
                <input
                  type="number"
                  name="duration"
                  value={course.duration}
                  onChange={inputHandler}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter Duration (e.g. 3 months)"
                  required
                />
              </div>
            </div>
            <div className="flex gap-4 mt-8 justify-end">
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
        {/* Table */}
        <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
          <h3 className="text-xl font-bold text-gray-700 mb-4">Course List</h3>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-blue-50">
                <th className="py-2 px-4 border-b text-left">ID</th>
                <th className="py-2 px-4 border-b text-left">Name</th>
                <th className="py-2 px-4 border-b text-left">Duration</th>
                <th className="py-2 px-4 border-b text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {courseList.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-gray-500">
                    No courses added yet.
                  </td>
                </tr>
              ) : (
                courseList.map((c, index) => (
                  <tr key={c.id} className="hover:bg-blue-50 transition">
                    <td className="py-2 px-4 border-b">{c.id}</td>
                    <td className="py-2 px-4 border-b">{c.name}</td>
                    <td className="py-2 px-4 border-b">{c.duration}</td>
                    <td className="py-2 px-4 border-b">
                      <button
                        onClick={() => showCourse(index)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-lg mr-2 hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCourse(c.id)}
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

export default Course
