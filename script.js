const tableCRUD = document.querySelector('table');

tableCRUD.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', () => {
        let userID = button.dataset.id;
        const data = {
            action: 'delete',
            id: userID
        }
        apiBackend(data);
    });
});

function apiBackend(data){
    fetch('api.php', { method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
    }).then(response => response.json())
      .then(data => {
        notifyMsg(data.status, data.message)
      });
}

function notifyMsg(status, message){
    const notifyDiv = document.createElement('div');
    notifyDiv.classList.add('notify');

    const statusSpan = document.createElement('span');
    statusSpan.textContent = status;
    notifyDiv.appendChild(statusSpan);
    const messageSpan = document.createElement('span');
    messageSpan.textContent = message;
    notifyDiv.appendChild(messageSpan);

    switch(status){
        case 'success':
            notifyDiv.style.backgroundColor = '#028502ff';
            break;
        case 'error':
            notifyDiv.style.backgroundColor = '#ff0000ff';
            break;
        default:
            notifyDiv.style.backgroundColor = '#000000ff';
    }
    document.body.appendChild(notifyDiv);

    setTimeout(() => {
        document.body.removeChild(notifyDiv);
        if(status === 'success'){
            location.reload();
        }
    }, 2000);
}

const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const userForm = document.getElementById('userForm');
const addUserBtn = document.querySelector('.addUserBtn');

tableCRUD.querySelectorAll('.edit-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('formId').value = button.dataset.id;
        document.getElementById('formName').value = button.dataset.name;
        document.getElementById('formLastname').value = button.dataset.lastname;
        document.getElementById('formAvatar').value = button.dataset.avatar;
        modal.style.display = 'flex';
    });
});

addUserBtn.addEventListener('click', () => {
    userForm.reset();
    document.getElementById('formId').value = '';
    modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const id = document.getElementById('formId').value;
    
    const data = {
        name: document.getElementById('formName').value,
        lastname: document.getElementById('formLastname').value,
        avatar: document.getElementById('formAvatar').value
    };
    
    if (id) {
        data.action = 'update';
        data.id = id;
    } else {
        data.action = 'insert';
    }
    
    apiBackend(data);
});