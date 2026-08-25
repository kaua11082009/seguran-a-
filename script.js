// Atualiza o valor do comprimento em tempo real
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');

lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = lengthSlider.value;
});

function gerarSenha() {
  const length = parseInt(document.getElementById('length').value);
  const useUpper = document.getElementById('upper').checked;
  const useLower = document.getElementById('lower').checked;
  const useNumbers = document.getElementById('numbers').checked;
  const useSymbols = document.getElementById('symbols').checked;

  let charset = '';
  if (useUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (useLower) charset += 'abcdefghijklmnopqrstuvwxyz';
  if (useNumbers) charset += '0123456789';
  if (useSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (charset.length === 0) {
    alert('Selecione pelo menos um conjunto de caracteres!');
    return;
  }

  // Geração criptograficamente segura
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);

  let password = '';
  for (let i = 0; i < length; i++) {
    password += charset[array[i] % charset.length];
  }

  document.getElementById('passwordDisplay').childNodes[0].textContent = password;

  // Cálculos matemáticos
  const N = charset.length;
  const L = length;
  const entropy = L * Math.log2(N);
  const possibilities = Math.pow(N, L);

  // Tempo estimado de quebra (10 bilhões tentativas/segundo)
  const attemptsPerSecond = 1e10;
  const seconds = possibilities / attemptsPerSecond;

  document.getElementById('entropy').textContent = entropy.toFixed(1) + ' bits';
  document.getElementById('possibilities').textContent = formatNumber(possibilities);
  document.getElementById('crackTime').textContent = formatTime(seconds);

  // Barra de força
  updateStrength(entropy);
}

function updateStrength(entropy) {
  const fill = document.getElementById('strengthFill');
  const text = document.getElementById('strengthText');
  let percent, color, label;

  if (entropy < 40) {
    percent = 25;
    color = '#dc2626';
    label = 'Muito Fraca';
  } else if (entropy < 60) {
    percent = 45;
    color = '#ea580c';
    label = 'Fraca';
  } else if (entropy < 80) {
    percent = 65;
    color = '#ca8a04';
    label = 'Razoável';
  } else if (entropy < 100) {
    percent = 85;
    color = '#16a34a';
    label = 'Forte';
  } else {
    percent = 100;
    color = '#15803d';
    label = 'Muito Forte';
  }

  fill.style.width = percent + '%';
  fill.style.background = color;
  text.textContent = `Força: ${label} (${entropy.toFixed(1)} bits)`;
  text.style.color = color;
}

function formatNumber(num) {
  if (num < 1e6) return num.toLocaleString('pt-BR');
  if (num < 1e9) return (num / 1e6).toFixed(1) + ' milhões';
  if (num < 1e12) return (num / 1e9).toFixed(1) + ' bilhões';
  if (num < 1e15) return (num / 1e12).toFixed(1) + ' trilhões';
  if (num < 1e18) return (num / 1e15).toFixed(1) + ' quadrilhões';
  return num.toExponential(2);
}

function formatTime(seconds) {
  if (seconds < 1) return 'instantâneo';
  if (seconds < 60) return seconds.toFixed(1) + ' segundos';
  if (seconds < 3600) return (seconds / 60).toFixed(1) + ' minutos';
  if (seconds < 86400) return (seconds / 3600).toFixed(1) + ' horas';
  if (seconds < 31536000) return (seconds / 86400).toFixed(1) + ' dias';
  if (seconds < 31536000 * 100) return (seconds / 31536000).toFixed(1) + ' anos';
  if (seconds < 31536000 * 1e6) return (seconds / 31536000 / 1000).toFixed(1) + ' mil anos';
  if (seconds < 31536000 * 1e9) return (seconds / 31536000 / 1e6).toFixed(1) + ' milhões de anos';
  return 'bilhões de anos+';
}

function copiarSenha() {
  const password = document.getElementById('passwordDisplay').childNodes[0].textContent;
  if (password.includes('Clique')) return;

  navigator.clipboard.writeText(password).then(() => {
    const btn = document.querySelector('.copy-btn');
    btn.textContent = 'Copiado!';
    setTimeout(() => btn.textContent = 'Copiar', 2000);
  });
}

// Gera uma senha ao carregar a página
window.onload = gerarSenha;