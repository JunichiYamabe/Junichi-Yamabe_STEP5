for (let i = 1; i <= 5; i++) {
  console.log(`ループ回数: ${i}`);
}

let bgChangeCount = 0;
let showCount = 0;
let addCount = 0;
let deleteCount = 0;

const bgBtn = document.getElementById('bg-btn');
const showBtn = document.getElementById('show-btn');
const addBtn = document.getElementById('add-btn');
const inputText = document.getElementById('input-text');
const displayArea = document.getElementById('display-area');
const rowCount = document.getElementById('row-count');
const tableBody = document.querySelector('#data-table tbody');

const bgClasses = ['lightblue', 'lightgreen', 'lightcoral'];
let bgClassIndex = 0;
bgBtn.addEventListener('click', () => {
  bgClasses.forEach(className => {
    document.body.classList.remove(className);
  });

  if (bgChangeCount < 5) {
      bgChangeCount++;
      console.log(`背景色変更が実行されました（通算: ${bgChangeCount}回目）`);
  }

  const nextClass = bgClasses[bgClassIndex];
  document.body.classList.add(nextClass);
  bgClassIndex = (bgClassIndex + 1) % bgClasses.length;
});

showBtn.addEventListener('click', () => {
  const value = inputText.value;

  if (value === '') {
    alert('入力値が空です。');
    return;
  }

  if (showCount < 5) {
    showCount++;
    console.log(`表示機能が実行されました（通算: ${showCount}回目）`);
  }

  displayArea.textContent = value;
  displayArea.classList.toggle('highlight');
});

function updateState() {
  const currentRows = tableBody.rows.length;
  rowCount.textContent = currentRows;

  if (currentRows >= 3) {
    showBtn.classList.add('hidden');
  } else {
    showBtn.classList.remove('hidden');
  }
}

addBtn.addEventListener('click', () => {
  const value = inputText.value;

  if (addCount < 5) {
    addCount++;
    console.log(`行追加が実行されました（通算: ${addCount}回目）`);
  }

  const newRow = tableBody.insertRow();
  const cellContent = newRow.insertCell(0);
  const cellAction = newRow.insertCell(1);
  cellContent.textContent = value;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '削除';
  
  deleteBtn.addEventListener('click', () => {
    
    if (deleteCount < 5) {
      deleteCount++;
      console.log(`行削除が実行されました（通算: ${deleteCount}回目）`);
    }

    newRow.remove();
    updateState();
  });

  cellAction.appendChild(deleteBtn);

  if (tableBody.rows.length > 3) {
    tableBody.deleteRow(0);
  }

  updateState();
});