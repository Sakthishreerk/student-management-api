
import { useEffect, useState } from 'react';
import API from './api/studentapi.js';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

function App() {

    // AUTHENTICATION STATES
    const [token, setToken] = useState(localStorage.getItem('token'));

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user'));
        } catch {
            return null;
        }
    });

    const [page, setPage] = useState('login');

    // CRUD STATES
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [student, setStudent] = useState({
        name: '', age: '', department: ''
    });

    const [teacher, setTeacher] = useState({
        name: '', subject: '', experience: ''
    });

    const [course, setCourse] = useState({
        courseName: '', duration: ''
    });

    const [department, setDepartment] = useState({
        departmentName: '', HOD: ''
    });

    const [editId, setEditId] = useState('');
    const [editType, setEditType] = useState('');

    // LOGIN
    const handleLogin = (data) => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        setToken(data.token);
        setUser(data.user);
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setToken(null);
        setUser(null);

        setStudents([]);
        setTeachers([]);
        setCourses([]);
        setDepartments([]);

        setPage('login');
        setEditId('');
        setEditType('');
    };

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

    // LOAD DATA AFTER LOGIN
    useEffect(() => {
        if (!token || !user) return;

        const loadData = async () => {
            try {
                await Promise.all([
                    getStudents(),
                    getTeachers(),
                    getCourses(),
                    getDepartments()
                ]);
            } catch (error) {
                console.error('Data loading error:', error);
                console.error('Server Response:', error.response?.data);

                if (error.response?.status === 401) {
                    handleLogout();
                }
            }
        };

        loadData();
    }, [token]);

    // STUDENT ADD / UPDATE
    const saveStudent = async (e) => {
        e.preventDefault();

        const data = {
            ...student,
            age: Number(student.age)
        };

        try {
            if (editType === 'student') {
                await API.put(`/students/${editId}`, data);
            } else {
                await API.post('/students', data);
            }

            setStudent({ name: '', age: '', department: '' });
            setEditId('');
            setEditType('');

            await getStudents();

        } catch (error) {
            console.error('Student Error:', error);
            console.error('Server Response:', error.response?.data);

            alert(
                error.response?.data?.message ||
                error.message ||
                'Student operation failed'
            );
        }
    };

    // TEACHER ADD / UPDATE
    const saveTeacher = async (e) => {
        e.preventDefault();

        const data = {
            ...teacher,
            experience: Number(teacher.experience)
        };

        try {
            if (editType === 'teacher') {
                await API.put(`/teachers/${editId}`, data);
            } else {
                await API.post('/teachers', data);
            }

            setTeacher({ name: '', subject: '', experience: '' });
            setEditId('');
            setEditType('');

            await getTeachers();

        } catch (error) {
            console.error('Teacher Error:', error);
            console.error('Server Response:', error.response?.data);

            alert(
                error.response?.data?.message ||
                error.message ||
                'Teacher operation failed'
            );
        }
    };

    // COURSE ADD / UPDATE
    const saveCourse = async (e) => {
        e.preventDefault();

        const data = {
            ...course,
            duration: Number(course.duration)
        };

        try {
            if (editType === 'course') {
                await API.put(`/courses/${editId}`, data);
            } else {
                await API.post('/courses', data);
            }

            setCourse({ courseName: '', duration: '' });
            setEditId('');
            setEditType('');

            await getCourses();

        } catch (error) {
            console.error('Course Error:', error);
            console.error('Server Response:', error.response?.data);

            alert(
                error.response?.data?.message ||
                error.message ||
                'Course operation failed'
            );
        }
    };

    // DEPARTMENT ADD / UPDATE
    const saveDepartment = async (e) => {
        e.preventDefault();

        try {
            if (editType === 'department') {
                await API.put(`/departments/${editId}`, department);
            } else {
                await API.post('/departments', department);
            }

            setDepartment({ departmentName: '', HOD: '' });
            setEditId('');
            setEditType('');

            await getDepartments();

        } catch (error) {
            console.error('Department Error:', error);
            console.error('Server Response:', error.response?.data);

            alert(
                error.response?.data?.message ||
                error.message ||
                'Department operation failed'
            );
        }
    };

    // DELETE FUNCTIONS
    const removeStudent = async (id) => {
        if (window.confirm('Delete this student?')) {
            try {
                await API.delete(`/students/${id}`);
                await getStudents();
            } catch (error) {
                console.error('Delete Student Error:', error);
                alert(error.response?.data?.message || error.message || 'Delete failed');
            }
        }
    };

    const removeTeacher = async (id) => {
        if (window.confirm('Delete this teacher?')) {
            try {
                await API.delete(`/teachers/${id}`);
                await getTeachers();
            } catch (error) {
                console.error('Delete Teacher Error:', error);
                alert(error.response?.data?.message || error.message || 'Delete failed');
            }
        }
    };

    const removeCourse = async (id) => {
        if (window.confirm('Delete this course?')) {
            try {
                await API.delete(`/courses/${id}`);
                await getCourses();
            } catch (error) {
                console.error('Delete Course Error:', error);
                alert(error.response?.data?.message || error.message || 'Delete failed');
            }
        }
    };

    const removeDepartment = async (id) => {
        if (window.confirm('Delete this department?')) {
            try {
                await API.delete(`/departments/${id}`);
                await getDepartments();
            } catch (error) {
                console.error('Delete Department Error:', error);
                alert(error.response?.data?.message || error.message || 'Delete failed');
            }
        }
    };

    // SHOW LOGIN / REGISTER
    if (!token || !user) {
        return (
            <>
                {page === 'register' ? (
                    <Register onSwitch={() => setPage('login')} />
                ) : (
                    <Login
                        onLogin={handleLogin}
                        onSwitch={() => setPage('register')}
                    />
                )}
            </>
        );
    }

    // DASHBOARD
    return (
        <div className="container">

            {/* DASHBOARD HEADER */}
            <header className="dashboard-header">
                <div>
                    <h1>Management System</h1>
                    <p>Welcome, {user.username}</p>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </header>

            {/* STUDENT MANAGEMENT */}
            <section className="management-section">
                <h2 className="section-title">Student Management</h2>

                <form className="crud-form" onSubmit={saveStudent}>
                    <input
                        placeholder="Student Name"
                        value={student.name}
                        onChange={e => setStudent({
                            ...student,
                            name: e.target.value
                        })}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Age"
                        value={student.age}
                        onChange={e => setStudent({
                            ...student,
                            age: e.target.value
                        })}
                        required
                    />

                    <input
                        placeholder="Department"
                        value={student.department}
                        onChange={e => setStudent({
                            ...student,
                            department: e.target.value
                        })}
                        required
                    />

                    <button type="submit" className="submit-btn">
                        {editType === 'student' ? 'Update Student' : 'Add Student'}
                    </button>

                    {editType === 'student' && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setStudent({ name: '', age: '', department: '' });
                                setEditId('');
                                setEditType('');
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map(s => (
                            <tr key={s._id}>
                                <td>{s.name}</td>
                                <td>{s.age}</td>
                                <td>{s.department}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="edit-btn"
                                        onClick={() => {
                                            setStudent({
                                                name: s.name,
                                                age: s.age,
                                                department: s.department
                                            });
                                            setEditId(s._id);
                                            setEditType('student');
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-btn"
                                        onClick={() => removeStudent(s._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* TEACHER MANAGEMENT */}
            <section className="management-section">
                <h2 className="section-title">Teacher Management</h2>

                <form className="crud-form" onSubmit={saveTeacher}>
                    <input
                        placeholder="Teacher Name"
                        value={teacher.name}
                        onChange={e => setTeacher({
                            ...teacher,
                            name: e.target.value
                        })}
                        required
                    />

                    <input
                        placeholder="Subject"
                        value={teacher.subject}
                        onChange={e => setTeacher({
                            ...teacher,
                            subject: e.target.value
                        })}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Experience (Years)"
                        value={teacher.experience}
                        onChange={e => setTeacher({
                            ...teacher,
                            experience: e.target.value
                        })}
                        required
                    />

                    <button type="submit" className="submit-btn">
                        {editType === 'teacher' ? 'Update Teacher' : 'Add Teacher'}
                    </button>

                    {editType === 'teacher' && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setTeacher({ name: '', subject: '', experience: '' });
                                setEditId('');
                                setEditType('');
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Subject</th>
                            <th>Experience</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {teachers.map(t => (
                            <tr key={t._id}>
                                <td>{t.name}</td>
                                <td>{t.subject}</td>
                                <td>{t.experience}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="edit-btn"
                                        onClick={() => {
                                            setTeacher({
                                                name: t.name,
                                                subject: t.subject,
                                                experience: t.experience
                                            });
                                            setEditId(t._id);
                                            setEditType('teacher');
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-btn"
                                        onClick={() => removeTeacher(t._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* COURSE MANAGEMENT */}
            <section className="management-section">
                <h2 className="section-title">Course Management</h2>

                <form className="crud-form" onSubmit={saveCourse}>
                    <input
                        placeholder="Course Name"
                        value={course.courseName}
                        onChange={e => setCourse({
                            ...course,
                            courseName: e.target.value
                        })}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Duration (Months)"
                        value={course.duration}
                        onChange={e => setCourse({
                            ...course,
                            duration: e.target.value
                        })}
                        required
                    />

                    <button type="submit" className="submit-btn">
                        {editType === 'course' ? 'Update Course' : 'Add Course'}
                    </button>

                    {editType === 'course' && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setCourse({ courseName: '', duration: '' });
                                setEditId('');
                                setEditType('');
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Course Name</th>
                            <th>Duration</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {courses.map(c => (
                            <tr key={c._id}>
                                <td>{c.courseName}</td>
                                <td>{c.duration} months</td>
                                <td>
                                    <button
                                        type="button"
                                        className="edit-btn"
                                        onClick={() => {
                                            setCourse({
                                                courseName: c.courseName,
                                                duration: c.duration
                                            });
                                            setEditId(c._id);
                                            setEditType('course');
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-btn"
                                        onClick={() => removeCourse(c._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* DEPARTMENT MANAGEMENT */}
            <section className="management-section">
                <h2 className="section-title">Department Management</h2>

                <form className="crud-form" onSubmit={saveDepartment}>
                    <input
                        placeholder="Department Name"
                        value={department.departmentName}
                        onChange={e => setDepartment({
                            ...department,
                            departmentName: e.target.value
                        })}
                        required
                    />

                    <input
                        placeholder="Head of Department (HOD)"
                        value={department.HOD}
                        onChange={e => setDepartment({
                            ...department,
                            HOD: e.target.value
                        })}
                        required
                    />

                    <button type="submit" className="submit-btn">
                        {editType === 'department' ? 'Update Department' : 'Add Department'}
                    </button>

                    {editType === 'department' && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setDepartment({ departmentName: '', HOD: '' });
                                setEditId('');
                                setEditType('');
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Department</th>
                            <th>HOD</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {departments.map(d => (
                            <tr key={d._id}>
                                <td>{d.departmentName}</td>
                                <td>{d.HOD}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="edit-btn"
                                        onClick={() => {
                                            setDepartment({
                                                departmentName: d.departmentName,
                                                HOD: d.HOD
                                            });
                                            setEditId(d._id);
                                            setEditType('department');
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-btn"
                                        onClick={() => removeDepartment(d._id)}
                                    >
                                        Delete
                                    </button>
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
