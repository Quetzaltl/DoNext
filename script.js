class TaskFlow {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.currentSort = 'created-desc';
        this.editingTaskId = null;
        this.initializeApp();
    }

    initializeApp() {
        this.bindEvents();
        this.updateStats();
        this.renderTasks();
    }

    bindEvents() {
        // Modal events
        document.getElementById('addTaskBtn').addEventListener('click', () => this.openModal());
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('taskModal').addEventListener('click', (e) => {
            if (e.target.id === 'taskModal') this.closeModal();
        });

        // Form events
        document.getElementById('taskForm').addEventListener('submit', (e) => this.handleSubmit(e));

        // Filter events
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => this.changeFilter(btn.dataset.filter));
        });

        // Search and sort events
        document.getElementById('searchInput').addEventListener('input', () => this.renderTasks());
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderTasks();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.openModal();
            }
        });
    }

    openModal(task = null) {
        this.editingTaskId = task ? task.id : null;
        const modal = document.getElementById('taskModal');
        const title = document.getElementById('modalTitle');
        const saveBtn = document.getElementById('saveBtn');

        if (task) {
            title.textContent = 'Edit Task';
            saveBtn.textContent = 'Update Task';
            this.populateForm(task);
        } else {
            title.textContent = 'Add New Task';
            saveBtn.textContent = 'Save Task';
            this.resetForm();
        }

        modal.style.display = 'block';
        document.getElementById('taskTitle').focus();
    }

    closeModal() {
        document.getElementById('taskModal').style.display = 'none';
        this.editingTaskId = null;
        this.resetForm();
    }

    populateForm(task) {
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description || '';
        document.getElementById('taskCategory').value = task.category;
        document.getElementById('taskPriority').value = task.priority;
        document.getElementById('taskDueDate').value = task.dueDate || '';
    }

    resetForm() {
        document.getElementById('taskForm').reset();
        document.getElementById('taskPriority').value = 'medium';
    }

    handleSubmit(e) {
        e.preventDefault();

        const taskData = {
            title: document.getElementById('taskTitle').value.trim(),
            description: document.getElementById('taskDescription').value.trim(),
            category: document.getElementById('taskCategory').value,
            priority: document.getElementById('taskPriority').value,
            dueDate: document.getElementById('taskDueDate').value,
        };

        if (this.editingTaskId) {
            this.updateTask(this.editingTaskId, taskData);
        } else {
            this.createTask(taskData);
        }

        this.closeModal();
    }

    createTask(taskData) {
        const task = {
            id: Date.now(),
            ...taskData,
            completed: false,
            createdAt: new Date().toISOString(),
        };

        this.tasks.push(task);
        this.saveTasks();
        this.updateStats();
        this.renderTasks();
        this.showNotification('Task created successfully!');
    }

    updateTask(id, taskData) {
        const taskIndex = this.tasks.findIndex(t => t.id === id);
        if (taskIndex !== -1) {
            this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...taskData };
            this.saveTasks();
            this.updateStats();
            this.renderTasks();
            this.showNotification('Task updated successfully!');
        }
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.updateStats();
            this.renderTasks();
        }
    }

    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveTasks();
            this.updateStats();
            this.renderTasks();
            this.showNotification('Task deleted successfully!');
        }
    }

    changeFilter(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        this.renderTasks();
    }

    getFilteredTasks() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        let filtered = this.tasks;

        // Apply text search
        if (searchTerm) {
            filtered = filtered.filter(task =>
                task.title.toLowerCase().includes(searchTerm) ||
                task.description.toLowerCase().includes(searchTerm) ||
                task.category.toLowerCase().includes(searchTerm)
            );
        }

        // Apply status filter
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        switch (this.currentFilter) {
            case 'completed':
                filtered = filtered.filter(task => task.completed);
                break;
            case 'pending':
                filtered = filtered.filter(task => !task.completed);
                break;
            case 'overdue':
                filtered = filtered.filter(task => 
                    !task.completed && task.dueDate && new Date(task.dueDate) < today
                );
                break;
            case 'today':
                filtered = filtered.filter(task => 
                    task.dueDate && new Date(task.dueDate).getTime() === today.getTime()
                );
                break;
        }

        // Apply sorting
        return this.sortTasks(filtered);
    }

    sortTasks(tasks) {
        return tasks.sort((a, b) => {
            switch (this.currentSort) {
                case 'created-asc':
                    return new Date(a.createdAt) - new Date(b.createdAt);
                case 'created-desc':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                case 'due-asc':
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                case 'due-desc':
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(b.dueDate) - new Date(a.dueDate);
                case 'priority-desc':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'priority-asc':
                    const priorityOrderAsc = { high: 3, medium: 2, low: 1 };
                    return priorityOrderAsc[a.priority] - priorityOrderAsc[b.priority];
                case 'title-asc':
                    return a.title.localeCompare(b.title);
                case 'title-desc':
                    return b.title.localeCompare(a.title);
                default:
                    return 0;
            }
        });
    }

    renderTasks() {
        const container = document.getElementById('tasksContainer');
        const tasks = this.getFilteredTasks();

        if (tasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>No tasks found</h3>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            `;
            return;
        }

        container.innerHTML = tasks.map(task => this.renderTask(task)).join('');
    }

    renderTask(task) {
        const isOverdue = !task.completed && task.dueDate && new Date(task.dueDate) < new Date();
        const dueDate = task.dueDate ? this.formatDate(task.dueDate) : null;

        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                     onclick="taskFlow.toggleTask(${task.id})">
                    ${task.completed ? '✓' : ''}
                </div>
                <div class="task-content">
                    <div class="task-title ${task.completed ? 'completed' : ''}">
                        ${this.escapeHtml(task.title)}
                    </div>
                    ${task.description ? `<div class="task-description">${this.escapeHtml(task.description)}</div>` : ''}
                    <div class="task-meta">
                        <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                        <span class="category-tag">${task.category}</span>
                        ${dueDate ? `<span class="due-date">📅 ${dueDate}</span>` : ''}
                        ${isOverdue ? '<span style="color: #e03e3e;">⚠️ Overdue</span>' : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="action-btn" onclick="taskFlow.editTask(${task.id})" title="Edit">
                        ✏️
                    </button>
                    <button class="action-btn delete" onclick="taskFlow.deleteTask(${task.id})" title="Delete">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            this.openModal(task);
        }
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const today = new Date();
        const overdue = this.tasks.filter(t => 
            !t.completed && t.dueDate && new Date(t.dueDate) < today
        ).length;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('pendingTasks').textContent = pending;
        document.getElementById('overdueTasks').textContent = overdue;
    }

    // Utility methods
    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
            });
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Trigger animation
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Data persistence
    loadTasks() {
        const stored = localStorage.getItem('taskFlowTasks');
        return stored ? JSON.parse(stored) : [];
    }

    saveTasks() {
        localStorage.setItem('taskFlowTasks', JSON.stringify(this.tasks));
    }

    // Export functionality
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tasks-export.json';
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // Bulk operations
    markAllComplete() {
        this.tasks.forEach(task => {
            if (!task.completed) {
                task.completed = true;
                task.completedAt = new Date().toISOString();
            }
        });
        this.saveTasks();
        this.updateStats();
        this.renderTasks();
        this.showNotification('All tasks marked as complete!');
    }

    deleteAllCompleted() {
        if (confirm('Are you sure you want to delete all completed tasks?')) {
            this.tasks = this.tasks.filter(t => !t.completed);
            this.saveTasks();
            this.updateStats();
            this.renderTasks();
            this.showNotification('All completed tasks deleted!');
        }
    }
}
const taskFlow = new TaskFlow();

window.taskFlow = taskFlow;