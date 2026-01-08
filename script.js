// Greeting
const hours = new Date().getHours();
const greetingText = hours < 12 ? "Good Morning" : hours < 18 ? "Good Afternoon" : "Good Evening";
document.getElementById('greeting').innerText = `${greetingText}!`;

// Timer Logic
let timerInterval;
let isRunning = false;
let totalSeconds;

const minutesInput = document.getElementById('minutes-input');
const secondsDisplay = document.getElementById('seconds-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');

startBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

function toggleTimer() {
    if (isRunning) {
        // Pause logic
        clearInterval(timerInterval);
        startBtn.innerText = "Resume";
        startBtn.style.background = "#9b7fe6"; // Original Purple
        minutesInput.disabled = false; // Allow editing again
        isRunning = false;
    } else {
        // Start logic
        let minutes = parseInt(minutesInput.value);
        
        if (isNaN(minutes) || minutes < 1) {
            alert("Please enter valid minutes!");
            return;
        }

        // Disable input while running so user can't change it mid-count
        minutesInput.disabled = true;
        
        // Calculate total seconds only if starting fresh, otherwise keep existing
        if (startBtn.innerText === "Start Focus") {
            totalSeconds = minutes * 60;
        }

        startBtn.innerText = "Pause";
        startBtn.style.background = "#ffadad"; // Cute Salmon color for pause
        isRunning = true;

        timerInterval = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                finishTimer();
            }
        }, 1000);
    }
}

function updateDisplay() {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    
    minutesInput.value = mins; // Update the input field visually
    secondsDisplay.innerText = secs.toString().padStart(2, '0');
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    minutesInput.disabled = false;
    minutesInput.value = 25; // Default back to 25
    secondsDisplay.innerText = "00";
    startBtn.innerText = "Start Focus";
    startBtn.style.background = "#9b7fe6";
}

function finishTimer() {
    isRunning = false;
    minutesInput.disabled = false;
    startBtn.innerText = "Start Focus";
    startBtn.style.background = "#9b7fe6";
    alert("✨ Great job! Focus session done. ✨");
}

// Task List Logic (Same powerful LocalStorage logic)
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

document.addEventListener('DOMContentLoaded', loadTasks);
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });

function addTask() {
    const text = taskInput.value;
    if (text === '') return;
    createTaskElement(text);
    saveTask(text);
    taskInput.value = '';
}

function createTaskElement(text) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${text}</span> <span class="delete-task">×</span>`;
    li.querySelector('.delete-task').addEventListener('click', () => {
        li.remove();
        deleteTask(text);
    });
    taskList.appendChild(li);
}

function saveTask(text) {
    let tasks = JSON.parse(localStorage.getItem('luminaTasks') || '[]');
    tasks.push(text);
    localStorage.setItem('luminaTasks', JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem('luminaTasks') || '[]');
    tasks.forEach(t => createTaskElement(t));
}

function deleteTask(text) {
    let tasks = JSON.parse(localStorage.getItem('luminaTasks') || '[]');
    tasks = tasks.filter(t => t !== text);
    localStorage.setItem('luminaTasks', JSON.stringify(tasks));
}
