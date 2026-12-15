

const BACKGROUND_KEY = "backgroundColor";
const TEXT_KEY = "TextColor"
let pendingColor = null;
let pendingColorType = null;


//bying duh ting

function requestBackgroundChange(color) {
   pendingColor = color;
   pendingColorType = "background";
}

function requestTextColorChange(color) {
   pendingColor = color;
   pendingColorType = "text";
}

function confirmBackgroundChange() {
   if (pendingColor === null) {
      return;
   }

   if (points < 1) {
      window.alert("You need at least 1 point to change a color.");
      cancelBackgroundChange();
      return;
   }

   points -= 1;
   updatePointsDisplay();

   if (pendingColorType === "background") {
      changeBackground(pendingColor);
   } else if (pendingColorType === "text") {
      changeTextColor(pendingColor);
   }
   cancelBackgroundChange();
}

function cancelBackgroundChange() {
   pendingColor = null;
   pendingColorType = null;
}

//background color changing
function changeBackground(BackgroundColor){

   document.body.style.backgroundColor = BackgroundColor;
   localStorage.setItem(BACKGROUND_KEY, BackgroundColor);

   if(BackgroundColor === `white`){
    document.body.style.color = `black`;
    localStorage.setItem(TEXT_KEY, "black")
   } else {
    document.body.style.color = `white`;
    localStorage.setItem(TEXT_KEY, "white")
   }
}
//save background color
const savedBackground = localStorage.getItem(BACKGROUND_KEY);
if (savedBackground) {
   document.body.style.backgroundColor = savedBackground;
}


//text color changing
function changeTextColor(TextColor){
   document.body.style.color = TextColor;
   localStorage.setItem(TEXT_KEY, TextColor);
}
//save background color
const savedTextColor = localStorage.getItem(TEXT_KEY);
if (savedTextColor) {
   document.body.style.color = savedTextColor;
}
