const screens = {
  upload: document.querySelector('.upload-screen'),
  analysing: document.querySelector('.analysing-screen'),
  result: document.querySelector('.result-screen')
};
const steps = [...document.querySelectorAll('.step')];
const videoInput = document.querySelector('#video-input');
const fileLabel = document.querySelector('#file-label');
const dropZone = document.querySelector('#drop-zone');
const progressBar = document.querySelector('#progress-bar');

function setScreen(name, stepNumber) {
  Object.values(screens).forEach((screen) => screen.classList.remove('active'));
  screens[name].classList.add('active');
  steps.forEach((step, index) => {
    step.classList.toggle('active', index + 1 === stepNumber);
    step.classList.toggle('complete', index + 1 < stepNumber);
    const marker = step.querySelector('span');
    marker.textContent = index + 1 < stepNumber ? '✓' : String(index + 1);
  });
}

function selectFile(file) {
  if (!file) return;
  fileLabel.textContent = file.name;
  dropZone.classList.add('has-file');
}

videoInput.addEventListener('change', (event) => selectFile(event.target.files[0]));
['dragenter', 'dragover'].forEach((eventName) => dropZone.addEventListener(eventName, (event) => {
  event.preventDefault();
  dropZone.classList.add('dragging');
}));
['dragleave', 'drop'].forEach((eventName) => dropZone.addEventListener(eventName, (event) => {
  event.preventDefault();
  dropZone.classList.remove('dragging');
}));
dropZone.addEventListener('drop', (event) => selectFile(event.dataTransfer.files[0]));

document.querySelector('#sample-button').addEventListener('click', () => {
  fileLabel.textContent = 'sample-shuttle-pass.mp4';
  dropZone.classList.add('has-file');
});

document.querySelector('#analyse-button').addEventListener('click', () => {
  setScreen('analysing', 2);
  progressBar.style.width = '0%';
  const analysisSteps = document.querySelectorAll('.analysis-steps span');
  analysisSteps.forEach((item, index) => item.classList.toggle('done', index === 0));
  let progress = 0;
  const timer = setInterval(() => {
    progress += 5;
    progressBar.style.width = `${progress}%`;
    if (progress >= 40) analysisSteps[1].classList.add('done');
    if (progress >= 75) analysisSteps[2].classList.add('done');
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => setScreen('result', 3), 250);
    }
  }, 70);
});

document.querySelector('#retry-button').addEventListener('click', () => {
  videoInput.value = '';
  fileLabel.textContent = 'Drop a 10-second video here';
  dropZone.classList.remove('has-file');
  setScreen('upload', 1);
});

document.querySelector('#master-button').addEventListener('click', () => {
  const toast = document.querySelector('#toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3400);
});

const menuButton = document.querySelector('.menu-button');
const header = document.querySelector('.site-header');
menuButton.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.site-header nav a').forEach((link) => link.addEventListener('click', () => {
  header.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
