const writeModal = document.getElementById('writeModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const writeForm = document.getElementById('writeForm');
const scriptList = document.querySelector('.script-list');

const profileModal = document.getElementById('profileModal');
const profileModalHeader = document.getElementById('profileModalHeader');
const profileNotice = document.getElementById('profileNotice');
const openProfileBtn = document.getElementById('openProfileBtn');
const closeProfileBtn = document.getElementById('closeProfileBtn');
const profileForm = document.getElementById('profileForm');
const topUsername = document.getElementById('topUsername');
const editUsername = document.getElementById('editUsername');

const viewModal = document.getElementById('viewModal');
const closeViewBtn = document.getElementById('closeViewBtn');
const copyCodeBtn = document.getElementById('copyCodeBtn');

// 페이지가 켜지자마자 프로필 설정창 강제로 띄우기
window.addEventListener('DOMContentLoaded', () => {
    profileModal.style.display = 'flex';
});

// 1. 글쓰기 팝업 제어
openModalBtn.addEventListener('click', () => { writeModal.style.display = 'flex'; });
closeModalBtn.addEventListener('click', () => { writeModal.style.display = 'none'; writeForm.reset(); });

// 2. 프로필 팝업 제어
openProfileBtn.addEventListener('click', () => { 
    profileModalHeader.innerText = "내 프로필 설정";
    profileNotice.style.display = 'none';
    closeProfileBtn.style.display = 'inline-block';
    profileModal.style.display = 'flex'; 
});
closeProfileBtn.addEventListener('click', () => { profileModal.style.display = 'none'; });

profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    topUsername.innerText = editUsername.value;
    alert('닉네임 설정이 완료되었습니다! 스크립트 허브에 오신 것을 환영합니다.');
    profileModalHeader.innerText = "내 프로필 설정";
    profileNotice.style.display = 'none';
    closeProfileBtn.style.display = 'inline-block';
    profileModal.style.display = 'none';
});

// 3. 새 글 올리기 기능
writeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const game = document.getElementById('scriptGame').value;
    const title = document.getElementById('scriptTitle').value;
    const desc = document.getElementById('scriptDesc').value;
    const code = document.getElementById('scriptCode').value;
    const today = new Date().toISOString().split('T')[0];

    const newCard = document.createElement('div');
    newCard.className = 'script-card';
    newCard.innerHTML = `<div class="card-header"><span class="game-tag">${game}</span><span class="card-date">${today}</span></div><div class="card-title">${title}</div><div class="card-desc">${desc}</div><div class="code-preview">${code}</div>`;
    newCard.addEventListener('click', () => { openViewModal(game, title, desc, code); });
    scriptList.insertBefore(newCard, scriptList.firstChild);
    writeModal.style.display = 'none';
    writeForm.reset();
});

// 4. 상세 보기 팝업 제어 함수
function openViewModal(game, title, desc, code) {
    document.getElementById('viewGame').innerText = game;
    document.getElementById('viewTitle').innerText = title;
    document.getElementById('viewDesc').innerText = desc;
    document.getElementById('viewCode').value = code;
    viewModal.style.display = 'flex';
}

document.querySelectorAll('.script-card').forEach(card => {
    card.addEventListener('click', () => {
        openViewModal(card.querySelector('.game-tag').innerText, card.querySelector('.card-title').innerText, card.querySelector('.card-desc').innerText, card.querySelector('.code-preview').innerText);
    });
});

closeViewBtn.addEventListener('click', () => { viewModal.style.display = 'none'; });

// 5. 코드 복사 기능
copyCodeBtn.addEventListener('click', () => {
    const codeTextarea = document.getElementById('viewCode');
    codeTextarea.select();
    document.execCommand('copy');
    alert('코드가 클립보드에 복사되었습니다! 게임에 붙여넣어 사용하세요.');
});