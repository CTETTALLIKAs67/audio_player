const tracks = [
  {title: "Карнавал", artist: "Тони Раут, Гарри Топор", src: "music/Karnaval.mp3", cover: "cover/Karnaval.jpeg"},
  {title: "Арес 12", artist: "Гарри Топор", src: "music/Ares-12.mp3", cover: "cover/Ares-12.jpeg" },
  {title: "Скованные одной цепью", artist: "Nautilus Pompilius", src: "music/Skovanie.mp3", cover: "cover/Skovanie.jpeg"},
  {title: "Судно", artist: "Molchat Doma", src: "music/Sudno.mp3", cover: "cover/Sudno.jpeg"},
  {title: "Killer, baby", artist: "Alfie Castley", src: "music/Killer baby.mp3", cover: "cover/Killer baby.jpeg"}
]

let current = 0
let isShuffle = false

const listBlock = document.getElementById('track')
const playerBlock = document.getElementById('player-block')
const items = document.querySelectorAll('#track li')
const audio = document.getElementById('audio-player')
const cover = document.getElementById('track-cover')
const title = document.getElementById('track-title')
const artist = document.getElementById('track-artist')
const playBtn = document.getElementById('play-btn')
const pauseBtn = document.getElementById('pause-btn')
const prevBtn = document.getElementById('prev-btn')
const nextBtn = document.getElementById('next-btn')
const shuffleBtn = document.getElementById('shuffle-btn')
const volume = document.getElementById('volume-slider')
const progressBar = document.getElementById('progress-bar')
const progress = document.getElementById('progress')
const currentTimeEl = document.getElementById('current-time')
const durationEl = document.getElementById('duration')

//загрузка трека
function loadTrack(i) {
    title.textContent = tracks[i].title
    artist.textContent = tracks[i].artist
    audio.src = tracks[i].src
    cover.src = tracks[i].cover
}

//клик по треку в списке
items.forEach((item, i) => {
    item.addEventListener('click', () => {
        current = i
        loadTrack(current)
        listBlock.style.display = 'none'
        playerBlock.style.display = 'block'
        audio.play()
    })
})

//кнопки
playBtn.addEventListener('click', () => {
    playBtn.style.opacity = '0.5'
    pauseBtn.style.opacity = '1'
    audio.play()
})
pauseBtn.addEventListener('click', () => {
    playBtn.style.opacity = '1'
    pauseBtn.style.opacity = '0.5'
    audio.pause()
})

nextBtn.addEventListener('click', () => {
    if (isShuffle){
        current = getRandomIndex()
    }
    else {
        current = (current + 1) % tracks.length
    }
    loadTrack(current)
    audio.play()
})

prevBtn.addEventListener('click', () => {
    current = (current - 1 + tracks.length) % tracks.length
    loadTrack(current)
    audio.play()
});

shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle
    shuffleBtn.style.opacity = isShuffle ? '0.5' : '1'
    if (isShuffle){
        current = getRandomIndex()
        playBtn.style.opacity = '0.5'
        pauseBtn.style.opacity = '1'
        loadTrack(current)
        audio.play()
    }
})

//перевод секунд в минут и секунды
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`
}

//обновление прогресса при воспроизведении
audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const percent = (audio.currentTime / audio.duration) * 100
    progress.style.width = percent + '%'
    currentTimeEl.textContent = formatTime(audio.currentTime)
  }
})

//установка длительности при загрузке метаданных
audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration)
})

//громкость
volume.addEventListener('input', () => {
    audio.volume = volume.value / 100
})

//следующий трек по окончании
audio.addEventListener('ended', () => nextBtn.click())

//получение рандомного индекса
function getRandomIndex(){
    let randomIndex
    do{
        randomIndex = Math.floor(Math.random() * tracks.length)
    } while (randomIndex === current)
    return randomIndex
}