const $ = id => document.getElementById(id);
const player = new Audio(); // 全站共用一個播放器，所以聲音不會重疊
let index = 0;

WORDS.forEach((item, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = item.letter;
  button.setAttribute('aria-label', item.letter + '，' + item.word);
  button.addEventListener('click', () => show(i));
  $('letters').append(button);
});

// 把金句中的詞彙標上底色
function markWord(line, word) {
  const row = document.createElement('span');
  const at = line.toLowerCase().indexOf(word.toLowerCase());
  if (at < 0) {
    row.textContent = line;
    return row;
  }
  const mark = document.createElement('mark');
  mark.textContent = line.slice(at, at + word.length);
  row.append(line.slice(0, at), mark, line.slice(at + word.length));
  return row;
}

function stop() {
  player.pause();
  $('message').textContent = '';
}

function show(i) {
  stop();
  index = i;
  const item = WORDS[i];
  $('painting').src = 'images/' + item.file + '.jpg';
  $('painting').alt = item.artist + '的油畫 ' + item.painting;
  const link = document.createElement('a');
  link.href = item.source;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = '芝加哥藝術博物館';
  $('credit').replaceChildren(item.artist + '，' + item.painting + '，' + item.year + '。', link);
  $('word').textContent = item.word;
  $('meaning').textContent = item.meaning;
  $('quote').replaceChildren(...item.quote.map(line => markWord(line, item.word)));
  $('translation').textContent = item.translation;
  $('source').textContent = item.speaker + '，《' + item.playZh + '》' + item.play + ' ' + item.scene;
  $('prev').disabled = i === 0;
  $('next').disabled = i === WORDS.length - 1;
  [...$('letters').children].forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  history.replaceState(null, '', '#' + item.letter);
}

async function play(folder) {
  const path = 'audio/' + folder + '/' + WORDS[index].file + '.mp3';
  player.src = path;
  $('message').textContent = '播放中…';
  try {
    await player.play();
  } catch (error) {
    if (error.name !== 'AbortError') $('message').textContent = '音檔播不出來，請檢查 ' + path;
  }
}

$('playWord').addEventListener('click', () => play('words'));
$('playQuote').addEventListener('click', () => play('quotes'));
player.addEventListener('ended', () => { $('message').textContent = ''; });
$('prev').addEventListener('click', () => show(index - 1));
$('next').addEventListener('click', () => show(index + 1));
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' && index > 0) show(index - 1);
  if (e.key === 'ArrowRight' && index < WORDS.length - 1) show(index + 1);
});

const start = WORDS.findIndex(item => '#' + item.letter === location.hash.toUpperCase());
show(start < 0 ? 0 : start);
