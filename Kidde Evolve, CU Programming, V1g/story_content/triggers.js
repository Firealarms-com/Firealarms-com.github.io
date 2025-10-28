function ExecuteScript(strId)
{
  switch (strId)
  {
      case "69lEhst5K5j":
        Script1();
        break;
      case "5Z7LpZOEU29":
        Script2();
        break;
      case "61c11hbC1jn":
        Script3();
        break;
      case "64D8DZIGoeD":
        Script4();
        break;
      case "5kgCg6roqrH":
        Script5();
        break;
      case "5mm7OTxmCJ2":
        Script6();
        break;
      case "5i8mCQi4Ll6":
        Script7();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('5WgjannxFwf');
const duration = 750;
const easing = 'ease-out';
const id = '6SJ51uiHB4j';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('6SBBjf0GoFV');
const duration = 750;
const easing = 'ease-out';
const id = '5xz6knCo6WE';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  player.once(() => {
const target = object('5qfiKTTKvv3');
const duration = 750;
const easing = 'ease-out';
const id = '63rjoTGJTt1';
const pulseAmount = 0.07;
const delay = 3555;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
