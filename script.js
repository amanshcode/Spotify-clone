let play=document.getElementById('play');
let progressbar=document.getElementById('progressBar');
let audio= new Audio('audio/1.mp3');
let currentsong=1;

play.addEventListener('click',()=>{
    if(audio.paused || audio.currentTime==0){
        audio.play();
        play.classList.remove('fa-circle-play')
        play.classList.add('fa-circle-pause')
    }else{
        audio.pause();
        play.classList.remove('fa-circle-pause')
        play.classList.add('fa-circle-play')
    }
})

audio.addEventListener('timeupdate',()=>{
    let progress=(audio.currentTime/audio.duration)*100;
    progressbar.value=progress;
    progressbar.style.background=`linear-gradient(to right,#21a600ff ${progress}%,#333 ${progress}%)`;
})
progressbar.addEventListener('input',function (){
    let value=this.value;
    this.style.background=`linear-gradient(to right,#21a600ff ${value}%,#333 ${value}%)`;
    audio.currentTime=(progressbar.value*audio.duration)/100;
});
let playmusic=Array.from(document.getElementsByClassName('playMusic'));
makeallplay=()=>{
    playmusic.forEach((element)=>{
        element.classList.remove('fa-circle-pause')
        element.classList.add('fa-circle-play')
    })
}
playmusic.forEach((elements)=>{
    elements.addEventListener('click',(e)=>{
        makeallplay();
        e.target.classList.remove('fa-circle-play')
        e.target.classList.add('fa-circle-pause')
        play.classList.remove('fa-circle-play')
        play.classList.add('fa-circle-pause')
        index=parseInt(e.target.id);
        currentsong=index;
        audio.src=`audio/${index}.mp3`;
        audio.currentTime=0;
        audio.play();
    })
})

playnextsong = () => {
    if(!songOnRepeat){
        let nextSong = (currentsong + 1) % playmusic.length;
        currentsong = nextSong == 0 ? 18 : nextSong;
    
        audio.src = order[currentsong-1].songPath;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
    } else {
        audio.src = order[currentsong-1].songPath;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
    }
}
playprevsong = () => {
    let prevSong = (currentsong - 1);
    currentsong = prevSong == 0 ? 18 : prevSong;
    audio.src = `audio/${currentsong}.mp3`;
    audio.currentTime = 0;
    audio.play();
    updateNowBar();
}
forward=document.getElementById('forward');
backward=document.getElementById('backward');

forward.addEventListener('click',()=>{
    playnextsong();
})
backward.addEventListener('click',()=>{
    playprevsong();
})
audio.addEventListener('ended',()=>{
    playnextsong();
})

let allMusic = Array.from(document.getElementsByClassName('working'));

songs = [
    { songName: 'Dhurandhar The Revenge - Aari Aari', songDes: 'Shashwat Sachdev', songImage: 'images/1.jpg', songPath: 'audio/1.mp3' },
    { songName: 'Kina Chir', songDes: 'The PropheC', songImage: 'images/2.jpg', songPath: 'audio/2.mp3' },
    { songName: 'Heartless (feat. Aastha Gill)', songDes: 'Badshah,Aastha Gill', songImage: 'images/3.jpg', songPath: 'audio/3.mp3' },
    { songName: 'Sanson Ki Mala', songDes: 'Rahat Fateh Ali Khan', songImage: 'images/4.jpg', songPath: 'audio/4.mp3' }
    // { songName: 'Song 5', songDes: 'This is the description for song 5', songImage: 'Images/5.jpg', songPath: 'Audio/5.mp3' },
    // { songName: 'Song 6', songDes: 'This is the description for song 6', songImage: 'Images/6.jpg', songPath: 'Audio/6.mp3' },
    // { songName: 'Song 7', songDes: 'This is the description for song 7', songImage: 'Images/7.jpg', songPath: 'Audio/7.mp3' },
    // { songName: 'Song 8', songDes: 'This is the description for song 8', songImage: 'Images/8.jpg', songPath: 'Audio/8.mp3' },
    // { songName: 'Song 9', songDes: 'This is the description for song 9', songImage: 'Images/9.jpg', songPath: 'Audio/9.mp3' },
    // { songName: 'Song 10', songDes: 'This is the description for song 10', songImage: 'Images/10.jpg', songPath: 'Audio/10.mp3' },
    // { songName: 'Song 11', songDes: 'This is the description for song 11', songImage: 'Images/11.jpg', songPath: 'Audio/11.mp3' },
    // { songName: 'Song 12', songDes: 'This is the description for song 12', songImage: 'Images/12.jpg', songPath: 'Audio/12.mp3' },
    // { songName: 'Song 13', songDes: 'This is the description for song 13', songImage: 'Images/13.jpg', songPath: 'Audio/13.mp3' },
    // { songName: 'Song 14', songDes: 'This is the description for song 14', songImage: 'Images/14.jpg', songPath: 'Audio/14.mp3' },
    // { songName: 'Song 15', songDes: 'This is the description for song 15', songImage: 'Images/15.jpg', songPath: 'Audio/15.mp3' },
    // { songName: 'Song 16', songDes: 'This is the description for song 16', songImage: 'Images/16.jpg', songPath: 'Audio/16.mp3' },
    // { songName: 'Song 17', songDes: 'This is the description for song 17', songImage: 'Images/17.jpg', songPath: 'Audio/17.mp3' },
    // { songName: 'Song 18', songDes: 'This is the description for song 18', songImage: 'Images/18.jpg', songPath: 'Audio/18.mp3' }
]
order = [...songs];

allMusic.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].songImage;
    element.getElementsByClassName('img-title')[0].innerText = songs[i].songName;
    element.getElementsByClassName('img-description')[0].innerText = songs[i].songDes;
});
let shuffle = document.getElementById('shuffle');
let repeat = document.getElementById('repeat');
let nowbar = document.querySelector('.nowbar');
let songOnRepeat = false;
let songOnShuffle = false;
function shuffleSongs (originalOrder) {
    order = [...originalOrder];
    for(i = order.length - 1; i > 0; i--){
        let j = Math.floor((Math.random) * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}
shuffle.addEventListener('click', () => {
    if(!songOnShuffle) {
        songOnShuffle = true;
        songOnRepeat = false;
        shuffle.classList.add('active');
        repeat.classList.remove('active');

        order = shuffleSongs(songs);
    } else {
        songOnShuffle = false;
        shuffle.classList.remove('active');

        order = songs;
    }
});
repeat.addEventListener('click', () => {
    if(!songOnRepeat) {
        songOnRepeat = true;
        songOnShuffle = false;
        repeat.classList.add('active');
        shuffle.classList.remove('active');
    } else {
        songOnRepeat = false;
        repeat.classList.remove('active');
    }
})
function updateNowBar () {
    nowbar.getElementsByTagName('img')[0].src = order[currentsong-1].songImage;
    nowbar.getElementsByClassName('img-title-info')[0].innerText = order[currentsong-1].songName;
    nowbar.getElementsByClassName('img-des-info')[0].innerText = order[currentsong-1].songDes;
}