console.log('welcome to sunsong ');
// variables
const masterButton = document.querySelector('#masterPlay');
const smallButton = Array.from(document.querySelectorAll('.miniPlay')) //
const nextPlay = document.querySelector('#next');
const prevPlay = document.querySelector('#previous');
const musicTimeBar = document.querySelector('.myProgressBar');
const songItems = Array.from(document.querySelectorAll('.songItems'));
let audioElement = new Audio("songs/1.mp3");
let songIndex = 1; // we keep it global cause we need it in next , prev and selecting song 

// addEventlistners

const songs = [
    {
        songName: "A million Dreams",
        filePath: "songs/1.mp3",
        coverPath: "cover/song1.jpeg",
    },
    {
        songName: "Never Enough",
        filePath: "songs/2.mp3",
        coverPath: "cover/never.enough.webp",
    },
    {
        songName: "The other side ",
        filePath: "songs/3.mp3",
        coverPath: "cover/the other side.webp",
    },
    {
        songName: "Nf-Turn up",
        filePath: "songs/4.mp3",
        coverPath: "cover/turn.the.music.up.webp",
    },
    {
        songName: "Playdate",
        filePath: "songs/5.mp3",
        coverPath: "cover/playdate.jpg",
    },
    {
        songName: "Waliian",
        filePath: "songs/6.m4a",
        coverPath: "cover/tattya.jpg",
    },
    {
        songName: "A million Dreams",
        filePath: "songs/7.mp3",
        coverPath: "cover/tattya.jpg",
    },
];

// function for timer 
const formatTime = (seconds)=> {
  const mins = Math.floor(seconds / 60);       // get total full minutes
  const secs = Math.floor(seconds % 60);       // get remaining seconds
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`; // zero-pad when needed
};


// automation of song name, songcover,song filepath through array songItems
songItems.forEach((element,i)=>{
    element.querySelector('.songIcon').src = songs[i].coverPath;
    element.querySelector('.songName').innerHTML = songs[i].songName;
});

 //make everyone play 
const makeAllPlay = () => {
    smallButton.forEach((element) => {
        // make all play if not 
        if (element.classList.contains("fa-circle-pause")) {
            element.classList.remove("fa-circle-pause");
            element.classList.add("fa-circle-play");   
        }
        // make master button play if not
        else{
            masterButton.classList.remove("fa-circle-pause");
            masterButton.classList.add("fa-circle-play");
        }
    })
}

// add eventlistner and make music playing 
// main button
masterButton.addEventListener('click', () => {
    if (masterButton.classList.contains('fa-circle-play')) {
        audioElement.play();
        masterButton.classList.remove("fa-circle-play");
        masterButton.classList.add("fa-circle-pause");
    }
    else {
        audioElement.pause();
        makeAllPlay();
        masterButton.classList.remove("fa-circle-pause");
        masterButton.classList.add("fa-circle-play");
    }
});

////////////////////////////////////////////

// music time bar progress
audioElement.addEventListener('timeupdate',()=>{
    let progress = (audioElement.currentTime/audioElement.duration);
    musicTimeBar.value = parseInt(progress*100); 
    let timer = document.querySelector(`.song-${songIndex}`);
   timer.innerHTML =  formatTime(audioElement.duration - audioElement.currentTime);  
});


// music-time bar touch feature 
musicTimeBar.addEventListener('input',()=>{
    audioElement.currentTime = musicTimeBar.value*audioElement.duration/100;

});



smallButton.forEach((element,i)=>{
    element.addEventListener('click',(e)=>{

     if (e.target.classList.contains("fa-circle-play")) {
            makeAllPlay();
            e.target.classList.remove("fa-circle-play");
            e.target.classList.add("fa-circle-pause");
            songIndex = parseInt(e.target.id);
            audioElement.src = `songs/${songIndex}.mp3` 
            audioElement.currentTime = 0;
            audioElement.play();
            if(masterButton.classList.contains('fa-circle-play')){
                masterButton.classList.remove('fa-circle-play');
                masterButton.classList.add('fa-circle-pause');
            }
        }
        // make master button play if not
        else{
            e.target.classList.remove("fa-circle-pause");
            e.target.classList.add("fa-circle-play");
            audioElement.pause();
            timer.innerHTML =  formatTime(audioElement.duration - audioElement.currentTime);
            if(masterButton.classList.contains('fa-circle-pause')){
                masterButton.classList.remove('fa-circle-pause');
                masterButton.classList.add('fa-circle-play');
            }
        }
    })
});
nextPlay.addEventListener('click',()=>{
    if(songIndex === 7 ) songIndex = 0;
    songIndex++;
    audioElement.src = `songs/${songIndex}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    makeAllPlay();
    let curr = document.querySelector(`.song-${songIndex}`);
    curr.classList.remove('fa-circle-play');
    curr.classList.add('fa-circle-pause');
    if(masterButton.classList.contains('fa-circle-play')){
        masterButton.classList.remove('fa-circle-play');
        masterButton.classList.add('fa-circle-pause');
    }
})
prevPlay.addEventListener('click',()=>{
    if(songIndex === 0 ) songIndex = 7;
    songIndex--;
    audioElement.src = `songs/${songIndex}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    makeAllPlay();
    let curr = document.querySelector(`.song-${songIndex}`);
    curr.classList.remove('fa-circle-play');
    curr.classList.add('fa-circle-pause');
    if(masterButton.classList.contains('fa-circle-play')){
        masterButton.classList.remove('fa-circle-play');
        masterButton.classList.add('fa-circle-pause');
    }
});
