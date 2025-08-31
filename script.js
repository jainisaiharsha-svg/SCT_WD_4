document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskDateTime = document.getElementById('task-datetime');
    const taskList = document.getElementById('task-list');

    // Corrected: Provide an empty array [] as a fallback.
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const renderTasks = () => {
        taskList.innerHTML = '';
        // Sort tasks by date before rendering
        tasks.sort((a, b) => new Date(a.datetime) - new Date(b.datetime));

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.setAttribute('data-id', task.id);

            const formattedDate = new Date(task.datetime).toLocaleString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            li.innerHTML = `
                <input type="checkbox" class="complete-cb" ${task.completed ? 'checked' : ''}>
                <div class="task-details">
                    <span class="task-text">${task.text}</span>
                    <div class="task-due-date">${formattedDate}</div>
                </div>
                <div class="task-actions">
                    <button class="edit-btn">
                        <svg fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z"></path><path fill-rule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clip-rule="evenodd"></path></svg>
                    </button>
                    <button class="delete-btn">
                        <svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                    </button>
                </div>
            `;
            taskList.appendChild(li);
        });
    };

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        const datetime = taskDateTime.value;

        // Corrected: Use logical OR || operator.
        if (text === '' || datetime === '') return;

        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
            datetime: datetime
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskForm.reset();
    });

    taskList.addEventListener('click', (e) => {
        const target = e.target;
        const parentLi = target.closest('.task-item');
        if (!parentLi) return;

        const taskId = Number(parentLi.getAttribute('data-id'));
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        // Handle checkbox click
        if (target.classList.contains('complete-cb')) {
            task.completed = target.checked;
            saveTasks();
            renderTasks();
        }

        // Corrected: Use .closest() for robust button clicks
        const deleteBtn = target.closest('.delete-btn');
        if (deleteBtn) {
            tasks = tasks.filter(t => t.id !== taskId);
            saveTasks();
            renderTasks();
        }

        // Corrected: Use .closest() for robust button clicks
        const editBtn = target.closest('.edit-btn');
        if (editBtn) {
            const taskTextSpan = parentLi.querySelector('.task-text');
            const isEditing = taskTextSpan.isContentEditable;

            if (isEditing) {
                taskTextSpan.contentEditable = false;
                editBtn.innerHTML = `<svg fill="currentColor" viewBox="0 0 20 20"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z"></path><path fill-rule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clip-rule="evenodd"></path></svg>`;
                task.text = taskTextSpan.textContent;
                saveTasks();
            } else {
                taskTextSpan.contentEditable = true;
                taskTextSpan.focus();
                editBtn.innerHTML = `<svg fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>`;
            }
        }
    });

    renderTasks();
});