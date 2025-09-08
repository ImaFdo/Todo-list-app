document.addEventListener('DOMContentLoaded', () => {

  const taskInput = document.getElementById('task-input');
  const addTaskBtn = document.getElementById('add-task-btn');
  const taskList = document.getElementById('task-list');
  const emptyImage = document.querySelector('.empty-image');
  const todoContainer = document.querySelector('.todos-container');
  const progressBar = document.getElementById('progress');
  const progressNumbers = document.getElementById('numbers');


  const emptyCaption = document.querySelector('.empty-caption');
  const toggleEmptyState = () => {
    const isEmpty = taskList.children.length === 0;
    emptyImage.style.display = isEmpty ? 'block' : 'none';
    if (emptyCaption) emptyCaption.style.display = isEmpty ? 'block' : 'none';
    todoContainer.style.width = '100%';
  };


  const updateProgress = (checkCompletion = true) => {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll('.task-checkbox:checked').length;
    progressBar.style.width = totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%';
    progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;
    if (checkCompletion && totalTasks && completedTasks === totalTasks) {
      confettiEffect();
    }
  };

  const saveTasksToLocalStorage = () => {
    const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
      text: li.querySelector('span').textContent,
      completed: li.querySelector('.task-checkbox').checked
    }));
    localStorage.setItem('tasks', JSON.stringify(tasks));
  };

    const loadTasksFromLocalStorage = () => {
        const saveTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        saveTasks.forEach(({text, completed}) => addTask(text, completed,false))
        toggleEmptyState();
        updateProgress();
    }


  const addTask = (text, completed = false, checkCompletion = true) => {
    const taskText = text || taskInput.value.trim();
    if (!taskText) {
      return;
    }
    const li = document.createElement('li');
    li.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${completed ? 'checked' : ''}/>
      <span>${taskText}</span>
      <div class="task-buttons">
        <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    const checkbox = li.querySelector('.task-checkbox');
    const editBtn = li.querySelector('.edit-btn');
    if (completed) {
      li.classList.add('completed');
      editBtn.disabled = true;
      editBtn.style.opacity = '0.5';
      editBtn.style.pointerEvents = 'none';
    }
    checkbox.addEventListener('change', () => {
      const isChecked = checkbox.checked;
      li.classList.toggle('completed', isChecked);
      editBtn.disabled = isChecked;
      editBtn.style.opacity = isChecked ? '0.5' : '1';
      editBtn.style.pointerEvents = isChecked ? 'none' : 'auto';
      updateProgress();
      saveTasksToLocalStorage();
    });
    editBtn.addEventListener('click', () => {
      if (!checkbox.checked) {
        taskInput.value = li.querySelector('span').textContent;
        li.remove();
        toggleEmptyState();
        updateProgress(false);
        saveTasksToLocalStorage();
      }
    });
    li.querySelector('.delete-btn').addEventListener('click', () => {
      li.remove();
      toggleEmptyState();
      updateProgress();
      saveTasksToLocalStorage();
    });
    taskList.appendChild(li);
    taskInput.value = '';
    toggleEmptyState();
    updateProgress(checkCompletion);
    saveTasksToLocalStorage();
  };
  addTaskBtn.addEventListener('click', (e) => {
    e.preventDefault();
    addTask();
  });
  // theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light');
      const icon = themeToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
      }
    });
  }
  taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTask();
    }
  });


  loadTasksFromLocalStorage();
});



function confettiEffect() {
  if (typeof confetti !== 'function') return;
  const count = 200,
    defaults = {
      origin: { y: 0.7 },
    };
  function fire(particleRatio, opts) {
    confetti(
      Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio),
      })
    );
  }
  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });
  fire(0.2, {
    spread: 60,
  });
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}