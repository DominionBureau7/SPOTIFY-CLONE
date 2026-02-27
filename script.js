console.log("Welcome to spotify");
// Initialize the variables
let songIndex = 0;
let audioElement = new Audio('songs/Closer.mp3.mp3');
let masterPlay = document.getElementById('masterplay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItem = Array.from(document.getElementsByClassName('songItem'));
let songs = [
    {songName: "Closer", filePath: "songs/Closer.mp3.mp3", coverPath: "covers/1.jpg"},
    {songName: "Gone Gone", filePath: "songs/Gonegone.mp3.mp3", coverPath: "covers/2.jpg"},
    {songName: "Kisi Se Pyar", filePath: "songs/Kisisepyar.mp3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Love Me Like You Do", filePath: "songs/Lovemelikeyoudo.mp3.mp3", coverPath: "covers/4.jpg"},
    {songName: "Night Changes", filePath: "songs/Nightchanges.mp3.mp3", coverPath: "covers/5.jpg"},
    {songName: "Perfect", filePath: "songs/Perfect.mp3.mp3", coverPath: "covers/6.jpg"},
    {songName: "Tum Se Hi", filePath: "songs/Tumsehi.mp3.mp3", coverPath: "covers/7.jpg"},
    {songName: "Until I Found You", filePath: "songs/Untilifoundyou.mp3.mp3", coverPath: "covers/8.jpg"},
    {songName: "Zara Sa", filePath: "songs/Zarasa.mp3.mp3", coverPath: "covers/9.jpg"},
    {songName: "Closer", filePath: "songs/Closer.mp3.mp3", coverPath: "covers/1.jpg"}
]

songItem.forEach((element, i)=>{
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});
// audioElement.play();

// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    }else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
})
// Listen to events

audioElement.addEventListener('timeupdate', ()=>{// This updates seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    myProgressBar.value = progress;
})
myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value*audioElement.duration/100;
})
const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('playSong')).forEach((element)=>{
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    })
}
Array.from(document.getElementsByClassName('playSong')).forEach((element)=>{// Convert all play buttons into an array and loop through them
    element.addEventListener('click', (e)=>{// Add click event listener to each play button
        makeAllPlays();// Reset all song play buttons to "play" icon
        songIndex = parseInt(e.target.id)// Get index of clicked song from button ID
        e.target.classList.remove('fa-circle-play');// Remove play icon from clicked button
        e.target.classList.add('fa-circle-pause');// Add pause icon to clicked button
        audioElement.src = songs[songIndex].filePath;// Load selected song audio file
        masterSongName.innerText = songs[songIndex].songName;// Display selected song name
        audioElement.currentTime = 0;// Start song from beginning
        audioElement.play();// Play the selected song
        gif.style.opacity = 1;// Show playing animation
        masterPlay.classList.remove('fa-circle-play');// Update master play button to pause icon
        masterPlay.classList.add('fa-circle-pause');// Show pause icon on master play button
    })
});
document.getElementById('next').addEventListener('click', ()=>{
    if (songIndex>=9) {
        songIndex = 0;
    }else{
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
});
document.getElementById('previous').addEventListener('click', ()=>{
    if (songIndex<=0) {
        songIndex = 9;
    }else{
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
});
