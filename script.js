'use strict';

const student_name  = 'yessen zhumagali';
const student_group = 'se-2419';

const banner = (title) => {
  const bar = '-'.repeat(Math.max(10, title.length + 8));
  console.log(`\n${bar}\n   ${title}\n${bar}`);
};

document.addEventListener('DOMContentLoaded', () => {
  const line = document.getElementById('studentLine');
  line.innerHTML = `Student: <code>${student_name}</code> &nbsp;•&nbsp; Group: <code>${student_group}</code>`;

  console.log(`Student: ${student_name}, Group: ${student_group}`);
  alert('Hello, JavaScript World!');

  document.getElementById('btnHello').addEventListener('click', () => {
    alert('Hello, JavaScript World!');
  });


  // Changing Content
  document.getElementById('btnChangeText').addEventListener('click', () => {
    const p = document.getElementById('changeMe');
    p.textContent = 'The paragraph text has been updated!';
  });

  // Changing Styles
  const styleBox = document.getElementById('styleBox');
  let bgToggle = false;
  let fontSizeIdx = 0;
  const fontSizes = ['1rem', '1.25rem', '1.5rem'];

  document.getElementById('btnBg').addEventListener('click', () => {
    bgToggle = !bgToggle;
    styleBox.style.background = bgToggle ? '#064e3b' : '#1f2937'; // teal-ish or default
  });

  document.getElementById('btnFont').addEventListener('click', () => {
    fontSizeIdx = (fontSizeIdx + 1) % fontSizes.length;
    styleBox.style.fontSize = fontSizes[fontSizeIdx];
  });

  // Creating & Removing Elements
  const list = document.getElementById('dynamicList');
  let itemCount = 0;

  document.getElementById('btnAddItem').addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = `Item ${++itemCount}`;
    list.appendChild(li);
  });

  document.getElementById('btnRemoveItem').addEventListener('click', () => {
    if (list.lastElementChild) {
      list.removeChild(list.lastElementChild);
      itemCount--;
    }
  });

  //Mouse Events
  const hoverBox = document.getElementById('hoverBox');
  const original = getComputedStyle(hoverBox).backgroundColor;
  hoverBox.addEventListener('mouseover', () => hoverBox.style.background = '#3f6212'); // olive
  hoverBox.addEventListener('mouseout',  () => hoverBox.style.background = original);

  //Keyboard Events
  const liveInput = document.getElementById('liveInput');
  const liveValue = document.getElementById('liveValue');
  liveInput.addEventListener('keyup', (e) => {
    liveValue.textContent = e.target.value;
  });

  // Form Validation
  const form = document.getElementById('signupForm');
  const formMsg = document.getElementById('formMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.textContent = ''; // reset
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (!name || !email || !password) {
      formMsg.textContent = 'Please fill in all fields.';
      return;
    }
    // Basic email pattern check
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      formMsg.textContent = 'Please enter a valid email address.';
      return;
    }
    if (password.length < 6) {
      formMsg.textContent = 'Password must be at least 6 characters.';
      return;
    }
    formMsg.style.color = 'var(--ok)';
    formMsg.textContent = 'Form is valid! (Submission prevented for demo)';
    setTimeout(()=>{
      formMsg.style.color = 'var(--err)';
      form.reset();
    }, 1200);
  });

  // To‑Do List
  const tasks = [];
  const todoInput = document.getElementById('todoInput');
  const btnAddTask = document.getElementById('btnAddTask');
  const todoList = document.getElementById('todoList');

  function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((t, idx) => {
      const li = document.createElement('li');
      li.className = 'todo-item';

      const span = document.createElement('span');
      span.className = 'todo-text' + (t.done ? ' completed' : '');
      span.textContent = t.text;
      span.title = 'Click to toggle completed';
      span.addEventListener('click', () => {
        tasks[idx].done = !tasks[idx].done;
        console.log('Toggled task:', tasks[idx]);
        renderTasks();
      });

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.setAttribute('aria-label', 'Delete task');
      del.textContent = '✖';
      del.addEventListener('click', () => {
        const removed = tasks.splice(idx, 1);
        console.log('Deleted task:', removed[0]);
        renderTasks();
      });

      li.appendChild(span);
      li.appendChild(del);
      todoList.appendChild(li);
    });
  }

  function addTask() {
    const text = todoInput.value.trim();
    if (!text) return;
    tasks.push({ text, done: false });
    console.log('Added task:', text, 'All tasks:', tasks);
    todoInput.value = '';
    renderTasks();
  }

  btnAddTask.addEventListener('click', addTask);
  todoInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') addTask();
  });
});
