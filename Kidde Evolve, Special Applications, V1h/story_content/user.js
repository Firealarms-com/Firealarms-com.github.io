window.InitUserScripts = function()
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
window.Script2 = function()
{
  document.addEventListener('keydown', function(event) {
    if (event.shiftKey) {
        var player = GetPlayer();
        player.SetVar("ShiftKeyPressed", true);
        
        // Show the hotspots
        player.SetState("Hotspot1", "Normal");
        player.SetState("Hotspot2", "Normal");
    }
});

document.addEventListener('keyup', function(event) {
    if (!event.shiftKey) {
        var player = GetPlayer();
        player.SetVar("ShiftKeyPressed", false);
        
        // Hide the hotspots
        player.SetState("Hotspot1", "Hidden");
        player.SetState("Hotspot2", "Hidden");
    }
});

}

window.Script3 = function()
{
  document.addEventListener('keydown', function(event) {
    if (event.shiftKey) {
        var player = GetPlayer();
        player.SetVar("ShiftKeyPressed", true);
        
        // Show the hotspots
        player.SetState("Hotspot1", "Normal");
        player.SetState("Hotspot2", "Normal");
    }
});

document.addEventListener('keyup', function(event) {
    if (!event.shiftKey) {
        var player = GetPlayer();
        player.SetVar("ShiftKeyPressed", false);
        
        // Hide the hotspots
        player.SetState("Hotspot1", "Hidden");
        player.SetState("Hotspot2", "Hidden");
    }
});

}

};
