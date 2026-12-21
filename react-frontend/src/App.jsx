
import { useEffect, useState } from 'react';
import API from './api/studentapi.js';
import './App.css';

function App() {
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [student, setStudent] = useState({ name: '', age: '', department: '' });
    const [teacher, setTeacher] = useState({ name: '', subject: '', experience: '' });
    const [course, setCourse] = useState({ courseName: '', duration: '' });
    const [department, setDepartment] = useState({ departmentName: '', HOD: '' });

    const [editId, setEditId] = useState('');

    // GET DATA
    const getStudents = async () => {
        const res = await API.get('/students');
        setStudents(res.data);
    };

    const getTeachers = async () => {
        const res = await API.get('/teachers');
        setTeachers(res.data);
    };

    const getCourses = async () => {
        const res = await API.get('/courses');
        setCourses(res.data);
    };

    const getDepartments = async () => {
        const res = await API.get('/departments');
        setDepartments(res.data);
    };

    useEffect(() => {
        getStudents();
        getTeachers();
        getCourses();
        getDepartments();
    }, []);

    // STUDENT ADD / UPDATE
    const saveStudent = async (e) => {
        e.preventDefault();

        const data = { ...student, age: Number(student.age) };

        if (editId) {
            await API.put(`/students/${editId}`, data);
            setEditId('');
        } else {
            await API.post('/students', data);
        }

        setStudent({ name: '', age: '', department: '' });
        getStudents();
    };

    // TEACHER ADD / UPDATE
    const saveTeacher = async (e) => {
        e.preventDefault();

        const data = { ...teacher, experience: Number(teacher.experience) };

        if (editId) {
            await API.put(`/teachers/${editId}`, data);
            setEditId('');
        } else {
            await API.post('/teachers', data);
        }

        setTeacher({ name: '', subject: '', experience: '' });
        getTeachers();
    };

    // COURSE ADD / UPDATE
    const saveCourse = async (e) => {
        e.preventDefault();

        const data = { ...course, duration: Number(course.duration) };

        if (editId) {
            await API.put(`/courses/${editId}`, data);
            setEditId('');
        } else {
            await API.post('/courses', data);
        }

        setCourse({ courseName: '', duration: '' });
        getCourses();
    };

    // DEPARTMENT ADD / UPDATE
    const saveDepartment = async (e) => {
        e.preventDefault();

        if (editId) {
            await API.put(`/departments/${editId}`, department);
            setEditId('');
        } else {
            await API.post('/departments', department);
        }

        setDepartment({ departmentName: '', HOD: '' });
        getDepartments();
    };

    // DELETE FUNCTIONS
    const removeStudent = async (id) => {
        if (window.confirm('Delete this student?')) {
            await API.delete(`/students/${id}`);
            getStudents();
        }
    };

    const removeTeacher = async (id) => {
        if (window.confirm('Delete this teacher?')) {
            await API.delete(`/teachers/${id}`);
            getTeachers();
        }
    };

    const removeCourse = async (id) => {
        if (window.confirm('Delete this course?')) {
            await API.delete(`/courses/${id}`);
            getCourses();
        }
    };

    const removeDepartment = async (id) => {
        if (window.confirm('Delete this department?')) {
            await API.delete(`/departments/${id}`);
            getDepartments();
        }
    };

    return (
        <div className="container">

            <h1>Management System</h1>

            {/* STUDENTS */}
            <section>
                <h2>Student Management</h2>

                <form onSubmit={saveStudent}>
                    <input placeholder="Student Name"
                        value={student.name}
                        onChange={e => setStudent({...student, name: e.target.value})}
                        required />

                    <input type="number" placeholder="Age"
                        value={student.age}
                        onChange={e => setStudent({...student, age: e.target.value})}
                        required />

                    <input placeholder="Department"
                        value={student.department}
                        onChange={e => setStudent({...student, department: e.target.value})}
                        required />

                    <button>{editId ? 'Update Student' : 'Add Student'}</button>
                </form>

                <table>
                    <thead>
                        <tr><th>Name</th><th>Age</th><th>Department</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {students.map(s => (
                            <tr key={s._id}>
                                <td>{s.name}</td>
                                <td>{s.age}</td>
                                <td>{s.department}</td>
                                <td>
                                    <button onClick={() => {
                                        setStudent({name:s.name, age:s.age, department:s.department});
                                        setEditId(s._id);
                                    }}>Edit</button>

                                    <button onClick={() => removeStudent(s._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* TEACHERS */}
            <section>
                <h2>Teacher Management</h2>

                <form onSubmit={saveTeacher}>
                    <input placeholder="Teacher Name"
                        value={teacher.name}
                        onChange={e => setTeacher({...teacher, name:e.target.value})}
                        required />

                    <input placeholder="Subject"
                        value={teacher.subject}
                        onChange={e => setTeacher({...teacher, subject:e.target.value})}
                        required />

                    <input type="number" placeholder="Experience (Years)"
                        value={teacher.experience}
                        onChange={e => setTeacher({...teacher, experience:e.target.value})}
                        required />

                    <button>{editId ? 'Update Teacher' : 'Add Teacher'}</button>
                </form>

                <table>
                    <thead>
                        <tr><th>Name</th><th>Subject</th><th>Experience</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {teachers.map(t => (
                            <tr key={t._id}>
                                <td>{t.name}</td>
                                <td>{t.subject}</td>
                                <td>{t.experience}</td>
                                <td>
                                    <button onClick={() => {
                                        setTeacher({name:t.name, subject:t.subject, experience:t.experience});
                                        setEditId(t._id);
                                    }}>Edit</button>
                                    <button onClick={() => removeTeacher(t._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* COURSES */}
            <section>
                <h2>Course Management</h2>

                <form onSubmit={saveCourse}>
                    <input placeholder="Course Name"
                        value={course.courseName}
                        onChange={e => setCourse({...course, courseName:e.target.value})}
                        required />

                    <input type="number" placeholder="Duration (Months)"
                        value={course.duration}
                        onChange={e => setCourse({...course, duration:e.target.value})}
                        required />

                    <button>{editId ? 'Update Course' : 'Add Course'}</button>
                </form>

                <table>
                    <thead>
                        <tr><th>Course Name</th><th>Duration</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {courses.map(c => (
                            <tr key={c._id}>
                                <td>{c.courseName}</td>
                                <td>{c.duration} months</td>
                                <td>
                                    <button onClick={() => {
                                        setCourse({courseName:c.courseName, duration:c.duration});
                                        setEditId(c._id);
                                    }}>Edit</button>
                                    <button onClick={() => removeCourse(c._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* DEPARTMENTS */}
            <section>
                <h2>Department Management</h2>

                <form onSubmit={saveDepartment}>
                    <input placeholder="Department Name"
                        value={department.departmentName}
                        onChange={e => setDepartment({...department, departmentName:e.target.value})}
                        required />

                    <input placeholder="Head of Department (HOD)"
                        value={department.HOD}
                        onChange={e => setDepartment({...department, HOD:e.target.value})}
                        required />

                    <button>{editId ? 'Update Department' : 'Add Department'}</button>
                </form>

                <table>
                    <thead>
                        <tr><th>Department</th><th>HOD</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {departments.map(d => (
                            <tr key={d._id}>
                                <td>{d.departmentName}</td>
                                <td>{d.HOD}</td>
                                <td>
                                    <button onClick={() => {
                                        setDepartment({departmentName:d.departmentName, HOD:d.HOD});
                                        setEditId(d._id);
                                    }}>Edit</button>
                                    <button onClick={() => removeDepartment(d._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

        </div>
    );
}

export default App;
