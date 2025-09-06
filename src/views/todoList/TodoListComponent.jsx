import React, { useState, useEffect } from 'react';
import { db } from '../../repositories/firebase/config.js'; 

import { 
    collection, 
    addDoc, 
    onSnapshot, 
    doc, 
    updateDoc, 
    deleteDoc,
    query,
    orderBy
} from "firebase/firestore";

export const TodoListComponent = () => {
     // Manejo del estado local del componente.
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [loading, setLoading] = useState(true);

     // Efecto para suscribirse a los cambios en la colección de tareas en tiempo real.
    useEffect(() => {
        const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'));
        // onSnapshot establece un listener que se actualiza automáticamente con los cambios en la DB.
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const tasksData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setTasks(tasksData);
            setLoading(false);
        });
        // Limpia el listener
        return () => unsubscribe();
    }, []);

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (newTask.trim() === '') return;   // Evita añadir tareas vacías.
        try {
            await addDoc(collection(db, 'tasks'), {
                text: newTask,
                completed: false,
                createdAt: new Date()
            });
            setNewTask(''); // Resetea el input después de añadir.
        } catch (error) {
            console.error("Error al agregar la tarea: ", error);
        }
    };

    const handleToggleComplete = async (task) => {
        const taskDoc = doc(db, 'tasks', task.id);
        try {
            await updateDoc(taskDoc, { completed: !task.completed });
        } catch (error) {
            console.error("Error al actualizar la tarea: ", error);
        }
    };
    
    const handleDeleteTask = async (id) => {
        const taskDoc = doc(db, 'tasks', id);
        try {
            await deleteDoc(taskDoc);
        } catch (error) {
            console.error("Error al eliminar la tarea: ", error);
        }
    }

    return (
        <div className="container">
            <header>
                <h1>Mi Día</h1>
                <p>Completa tus tareas, una a la vez.</p>
            </header>

            {/* Formulario para la creación de nuevas tareas */}
            <form onSubmit={handleAddTask} className="task-form">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Ej: Terminar las tareas de React ..."
                    className="task-input"
                />
                <button type="submit" className="add-button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
            </form>

            {/* Lista de tareas renderizadas desde el estado */}
            <div className="task-list">
                {loading && <p className="loading-text">Cargando tareas...</p>}
                {!loading && tasks.length === 0 && (
                    <p className="empty-state">¡Felicidades! No tienes tareas pendientes.</p>
                )}
                {tasks.map(task => (
                    <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                        <div className="checkbox-container" onClick={() => handleToggleComplete(task)}>
                            <div className="checkbox">
                                {task.completed && (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                )}
                            </div>
                        </div>
                        
                        <span className="task-text">{task.text}</span>
                        
                        <button onClick={() => handleDeleteTask(task.id)} className="delete-button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};