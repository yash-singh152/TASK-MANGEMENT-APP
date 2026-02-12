import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [notes, setNotes] = useState([]);

    // Task State
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDesc, setTaskDesc] = useState('');

    // Note State
    const [noteTitle, setNoteTitle] = useState('');
    const [noteContent, setNoteContent] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchTasks();
        fetchNotes();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await api.get('tasks/');
            setTasks(response.data);
        } catch (err) {
            if (err.response && err.response.status === 401) {
                navigate('/login');
            }
        }
    };

    const fetchNotes = async () => {
        try {
            const response = await api.get('notes/');
            setNotes(response.data);
        } catch (err) {
            console.error("Failed to fetch notes", err);
        }
    };

    // --- Task Handlers ---
    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('tasks/', { title: taskTitle, description: taskDesc });
            setTaskTitle('');
            setTaskDesc('');
            fetchTasks();
        } catch (err) {
            console.error('Failed to create task', err);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`tasks/${id}/`);
            fetchTasks();
        } catch (err) {
            console.error('Failed to delete task', err);
        }
    };

    // --- Note Handlers ---
    const handleCreateNote = async (e) => {
        e.preventDefault();
        try {
            await api.post('notes/', { title: noteTitle, content: noteContent });
            setNoteTitle('');
            setNoteContent('');
            fetchNotes();
        } catch (err) {
            console.error('Failed to create note', err);
        }
    };

    const handleDeleteNote = async (id) => {
        try {
            await api.delete(`notes/${id}/`);
            fetchNotes();
        } catch (err) {
            console.error('Failed to delete note', err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        navigate('/login');
    };

    return (
        <div className="container">
            <div className="dashboard-header">
                <h2>Dashboard</h2>
                <button onClick={handleLogout} className="btn">Logout</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                {/* --- TASKS SECTION --- */}
                <div>
                    <h3 style={{ borderBottom: '2px solid var(--primary-color)', paddingBottom: '0.5rem' }}>Tasks</h3>

                    <div className="task-form">
                        <form onSubmit={handleCreateTask}>
                            <div className="form-group">
                                <input
                                    type="text"
                                    value={taskTitle}
                                    onChange={(e) => setTaskTitle(e.target.value)}
                                    placeholder="Task Title"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <textarea
                                    value={taskDesc}
                                    onChange={(e) => setTaskDesc(e.target.value)}
                                    placeholder="Task Description"
                                    rows="2"
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Add Task</button>
                        </form>
                    </div>

                    <div className="tasks-container">
                        {tasks.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)' }}>No tasks.</p>
                        ) : (
                            <ul className="task-list">
                                {tasks.map((task) => (
                                    <li key={task.id} className="task-item">
                                        <div className="task-content">
                                            <h4>{task.title}</h4>
                                            {task.description && <p>{task.description}</p>}
                                        </div>
                                        <button
                                            onClick={() => handleDeleteTask(task.id)}
                                            className="btn btn-danger"
                                        >
                                            Delete
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

                {/* --- NOTES SECTION --- */}
                <div>
                    <h3 style={{ borderBottom: '2px solid var(--success-color)', paddingBottom: '0.5rem' }}>Notes</h3>

                    <div className="task-form" style={{ borderColor: 'var(--success-color)' }}>
                        <form onSubmit={handleCreateNote}>
                            <div className="form-group">
                                <input
                                    type="text"
                                    value={noteTitle}
                                    onChange={(e) => setNoteTitle(e.target.value)}
                                    placeholder="Note Title"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <textarea
                                    value={noteContent}
                                    onChange={(e) => setNoteContent(e.target.value)}
                                    placeholder="Note Content"
                                    rows="2"
                                ></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ backgroundColor: 'var(--success-color)' }}>Add Note</button>
                        </form>
                    </div>

                    <div className="tasks-container">
                        {notes.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)' }}>No notes.</p>
                        ) : (
                            <ul className="task-list">
                                {notes.map((note) => (
                                    <li key={note.id} className="task-item" style={{ borderColor: 'var(--success-color)' }}>
                                        <div className="task-content">
                                            <h4>{note.title}</h4>
                                            <p>{note.content}</p>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteNote(note.id)}
                                            className="btn btn-danger"
                                        >
                                            Delete
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
