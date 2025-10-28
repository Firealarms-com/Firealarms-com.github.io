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
window.Script1 = function()
{
  var player = GetPlayer();

function updateLEDState() {
    var alarmState = player.GetVar("alarmState");
    var ledElement = document.querySelector("[data-acc-text='LED_FOR_ALARM']");

    if (alarmState === "AMBER") {
        // Change the state of LED_FOR_ALARM to "AMBER"
        ledElement.setAttribute("aria-pressed", "true");
    } else {
        // Change the state of LED_FOR_ALARM to "Normal"
        ledElement.setAttribute("aria-pressed", "false");
    }
}

// Update the LED state initially
updateLEDState();

// Update the LED state whenever the variable changes
player.AddListener("alarmState", updateLEDState);

}

window.Script2 = function()
{
  function updateDateTime() {
    var currentDate = new Date();
    var hours = currentDate.getHours();
    var minutes = currentDate.getMinutes();
    var day = currentDate.getDate();
    var month = currentDate.getMonth() + 1; // Months are zero-based
    var year = currentDate.getFullYear();

    // Format time as HH:MM
    var formattedTime = hours.toString().padStart(2, '0') + ':' +
                        minutes.toString().padStart(2, '0');

    // Format date as MM/DD/YYYY
    var formattedDate = month.toString().padStart(2, '0') + '/' +
                        day.toString().padStart(2, '0') + '/' +
                        year.toString();

    // Store in variables
    var player = GetPlayer();
    player.SetVar("todaysTime", formattedTime);
    player.SetVar("todaysDate", formattedDate);
}

// Update every minute
setInterval(updateDateTime, 60000);

// Initial call to set the time and date immediately
updateDateTime();
}

window.Script3 = function()
{
  let currentTime = new Date();

// Getting the date
let month = currentTime.getMonth() + 1;
let day = currentTime.getDate();
let year = currentTime.getFullYear();
let dateString = month + "/" + day + "/" + year;

// Getting the time
let hours = currentTime.getHours();
let minutes = currentTime.getMinutes();
let ampm = hours >= 12 ? 'PM' : 'AM';
hours = hours % 12;
hours = hours ? hours : 12; // the hour '0' should be '12'
minutes = minutes < 10 ? '0' + minutes : minutes;
let timeString = hours + ':' + minutes + ' ' + ampm;

// Pushing data to Storyline
let player = GetPlayer();
player.SetVar("todaysDate", dateString);
player.SetVar("todaysTime", timeString);

}

window.Script4 = function()
{
  function updateDateTime() {
    var currentDate = new Date();
    var hours = currentDate.getHours();
    var minutes = currentDate.getMinutes();
    var day = currentDate.getDate();
    var month = currentDate.getMonth() + 1; // Months are zero-based
    var year = currentDate.getFullYear();

    // Format time as HH:MM
    var formattedTime = hours.toString().padStart(2, '0') + ':' +
                        minutes.toString().padStart(2, '0');

    // Format date as MM/DD/YYYY
    var formattedDate = month.toString().padStart(2, '0') + '/' +
                        day.toString().padStart(2, '0') + '/' +
                        year.toString();

    // Store in variables
    var player = GetPlayer();
    player.SetVar("todaysTime", formattedTime);
    player.SetVar("todaysDate", formattedDate);
}

// Update every minute
setInterval(updateDateTime, 60000);

// Initial call to set the time and date immediately
updateDateTime();
}

window.Script5 = function()
{
  function updateNavStates() {
    var player = GetPlayer();
    if (!player) {
        console.error("updateNavStates: Player not found.");
        return;
    }

    // Get enabled status from Storyline variables
    var alarmEnabled = player.GetVar("AlarmEnabled");
    var supervisoryEnabled = player.GetVar("SupervisoryEnabled");
    var troubleEnabled = player.GetVar("TroubleEnabled");
    var monitorEnabled = player.GetVar("MonitorEnabled");

    console.log("updateNavStates: Running - States Enabled:", { A: alarmEnabled, S: supervisoryEnabled, T: troubleEnabled, M: monitorEnabled });

    // Define the order of potential items and their target variable names
    var buttonOrder = [
        { name: "Alarm", enabled: alarmEnabled, variable: "AlarmNavState" },
        { name: "Supervisory", enabled: supervisoryEnabled, variable: "SupervisoryNavState" },
        { name: "Trouble", enabled: troubleEnabled, variable: "TroubleNavState" },
        { name: "Monitor", enabled: monitorEnabled, variable: "MonitorNavState" }
        // Add more here if needed, in the desired display order
    ];

    var positionCounter = 1; // To determine Pos1, Pos2, etc.
    var enabledCount = 0;

    // Determine the target state for each button
    buttonOrder.forEach(function(item) {
        var targetState = "Hidden"; // Default to hidden state name

        if (item.enabled) {
            // If the item is enabled, assign its position state name
            targetState = "Pos" + positionCounter;
            positionCounter++; // Increment for the next enabled item
            enabledCount++;
        }

        // Set the Storyline variable that will trigger the state change in Storyline
        player.SetVar(item.variable, targetState);
        console.log("updateNavStates: Setting " + item.variable + " to: '" + targetState + "'");
    });

    // Update counts for potential display within button states
    player.SetVar("EnabledCount", enabledCount);
    player.SetVar("AlarmCount", alarmEnabled ? 1 : 0);
    player.SetVar("SupervisoryCount", supervisoryEnabled ? 1 : 0);
    player.SetVar("TroubleCount", troubleEnabled ? 1 : 0);
    player.SetVar("MonitorCount", monitorEnabled ? 1 : 0);

    // Update flag for "No Events" message
    player.SetVar("ShowNoEvents", enabledCount === 0);

    console.log("updateNavStates: Finished. EnabledCount:", enabledCount, "ShowNoEvents:", (enabledCount === 0));
}

// Execute the function - This will be called by Storyline triggers
updateNavStates();
}

window.Script6 = function()
{
  var player = GetPlayer(); // Access the Storyline player object
var showComplete = player.GetVar("ShowCompleteButton"); // Get the value of the Storyline variable

if (showComplete) {
    player.SetVar("Layer_Visible_CompleteModuleLayer", true); // Set the layer visibility variable to true
}
}

window.Script7 = function()
{
  var player = GetPlayer(); // Access the Storyline player object
var showComplete = player.GetVar("ShowCompleteButton"); // Get the value of the Storyline variable

if (showComplete) {
    player.SetVar("Layer_Visible_CompleteModuleLayer", true); // Set the layer visibility variable to true
}
}

window.Script8 = function()
{
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Tab') {
        event.preventDefault(); // Prevents default Tab behavior
        // Optional: Add custom behavior for Tab key, e.g., for simulation
        var player = GetPlayer();
        player.SetVar("TabPressed", true); // Set a Storyline variable to track Tab press
    }
});
}

window.Script9 = function()
{
  var player = GetPlayer();
var username = player.GetVar("VAR_USERID");
var password = player.GetVar("VAR_PIN");
var isValid = false;

var validCombos = [
  { user: "001", pass: "1234" },
  { user: "002", pass: "1234" },
  { user: "009", pass: "1234" }
];

for (var i = 0; i < validCombos.length; i++) {
  if (username === validCombos[i].user && password === validCombos[i].pass) {
    isValid = true;
    break;
  }
}

player.SetVar("IsValid", isValid);
}

window.Script10 = function()
{
  // Get the Storyline player
var player = GetPlayer();

// Generate a random 6-digit number (between 100000 and 999999)
var randomPIN = Math.floor(100000 + Math.random() * 900000);

// Set the Storyline variable 'GeneratedPIN' to the random PIN
player.SetVar("GeneratedPIN", randomPIN);
}

window.Script11 = function()
{
  // Get the Storyline player
var player = GetPlayer();

// Generate a random 6-digit number (between 100000 and 999999)
var randomPIN = Math.floor(100000 + Math.random() * 900000);

// Set the Storyline variable 'GeneratedPIN' to the random PIN
player.SetVar("GeneratedPIN", randomPIN);
}

window.Script12 = function()
{
  // Get the Storyline player
var player = GetPlayer();

// Generate a random 6-digit number (between 100000 and 999999)
var randomPIN = Math.floor(100000 + Math.random() * 900000);

// Set the Storyline variable 'GeneratedPIN' to the random PIN
player.SetVar("GeneratedPIN", randomPIN);
}

window.Script13 = function()
{
  // Get the Storyline player
var player = GetPlayer();

// Generate a random 6-digit number (between 100000 and 999999)
var randomPIN = Math.floor(100000 + Math.random() * 900000);

// Set the Storyline variable 'GeneratedPIN' to the random PIN
player.SetVar("GeneratedPIN", randomPIN);
}

window.Script14 = function()
{
  // Get the Storyline player
var player = GetPlayer();

// Generate a random 6-digit number (between 100000 and 999999)
var randomPIN = Math.floor(100000 + Math.random() * 900000);

// Set the Storyline variable 'GeneratedPIN' to the random PIN
player.SetVar("GeneratedPIN", randomPIN);
}

window.Script15 = function()
{
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Tab') {
        event.preventDefault(); // Prevents default Tab behavior
        // Optional: Add custom behavior for Tab key, e.g., for simulation
        var player = GetPlayer();
        player.SetVar("TabPressed", true); // Set a Storyline variable to track Tab press
    }
});
}

window.Script16 = function()
{
  // Get the Storyline player
var player = GetPlayer();

// List of button names (LI01 to LI08)
var buttons = [
    "LI01", // Reset All
    "LI02", // Date and Time
    "LI03", // Freeze
    "LI04", // Read Lock
    "LI05", // Remote Read Lock
    "LI06", // Indicator Test
    "LI07", // Reboot
    "LI08"  // Optional 8th option
];

// Function to deselect all buttons and set them to Normal state
function deselectAll() {
    buttons.forEach(function(btn) {
        player.SetVar(btn + "_state", "Normal");
    });
    // Disable the Issue Command button when no option is selected
    player.SetVar("btnIssueCommand_state", "Disabled");
    // Reset the SelectedOption variable
    player.SetVar("SelectedOption", "None");
}

// Function to handle button clicks
function selectButton(buttonName) {
    // Deselect all buttons first
    deselectAll();
    // Select the clicked button
    player.SetVar(buttonName + "_state", "Selected");
    // Update the Storyline variable to track the selected option
    player.SetVar("SelectedOption", buttonName);
    // Enable the Issue Command button
    player.SetVar("btnIssueCommand_state", "Normal");
}

// Add click event listeners to each button
buttons.forEach(function(btn) {
    var buttonElement = document.querySelector("[data-acc-text='" + btn + "']");
    if (buttonElement) {
        buttonElement.addEventListener("click", function() {
            selectButton(btn);
        });
    } else {
        console.log("Button not found: " + btn); // Debugging aid
    }
});

// Initially deselect all buttons and disable the Issue Command button
deselectAll();
}

window.Script17 = function()
{
  var player = GetPlayer();
// Reuse the deselectAll function (you can define it globally if needed)
function deselectAll() {
    var buttons = ["LI01", "LI02", "LI03", "LI04", "LI05", "LI06", "LI07", "LI08", "LI09", "LI10"];
    buttons.forEach(function(btn) {
        player.SetVar(btn + "_state", "Normal");
    });
    player.SetVar("btnIssueCommand_state", "Disabled");
    player.SetVar("SelectedOption", "None");
}
deselectAll();
}

window.Script18 = function()
{
  var player = GetPlayer();
// Reuse the deselectAll function (you can define it globally if needed)
function deselectAll() {
    var buttons = ["LI01", "LI02", "LI03", "LI04", "LI05", "LI06", "LI07", "LI08"];
    buttons.forEach(function(btn) {
        player.SetVar(btn + "_state", "Normal");
    });
    player.SetVar("btnIssueCommand_state", "Disabled");
    player.SetVar("SelectedOption", "None");
}
deselectAll();
}

window.Script19 = function()
{
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Tab') {
        event.preventDefault(); // Prevents default Tab behavior
        // Optional: Add custom behavior for Tab key, e.g., for simulation
        var player = GetPlayer();
        player.SetVar("TabPressed", true); // Set a Storyline variable to track Tab press
    }
});
}

window.Script20 = function()
{
  function updateNavStates() {
    var player = GetPlayer();
    if (!player) {
        console.error("updateNavStates: Player not found.");
        return;
    }

    // Get enabled status from Storyline variables
    var alarmEnabled = player.GetVar("AlarmEnabled");
    var supervisoryEnabled = player.GetVar("SupervisoryEnabled");
    var troubleEnabled = player.GetVar("TroubleEnabled");
    var monitorEnabled = player.GetVar("MonitorEnabled");

    console.log("updateNavStates: Running - States Enabled:", { A: alarmEnabled, S: supervisoryEnabled, T: troubleEnabled, M: monitorEnabled });

    // Define the order of potential items and their target variable names
    var buttonOrder = [
        { name: "Alarm", enabled: alarmEnabled, variable: "AlarmNavState" },
        { name: "Supervisory", enabled: supervisoryEnabled, variable: "SupervisoryNavState" },
        { name: "Trouble", enabled: troubleEnabled, variable: "TroubleNavState" },
        { name: "Monitor", enabled: monitorEnabled, variable: "MonitorNavState" }
        // Add more here if needed, in the desired display order
    ];

    var positionCounter = 1; // To determine Pos1, Pos2, etc.
    var enabledCount = 0;

    // Determine the target state for each button
    buttonOrder.forEach(function(item) {
        var targetState = "Hidden"; // Default to hidden state name

        if (item.enabled) {
            // If the item is enabled, assign its position state name
            targetState = "Pos" + positionCounter;
            positionCounter++; // Increment for the next enabled item
            enabledCount++;
        }

        // Set the Storyline variable that will trigger the state change in Storyline
        player.SetVar(item.variable, targetState);
        console.log("updateNavStates: Setting " + item.variable + " to: '" + targetState + "'");
    });

    // Update counts for potential display within button states
    player.SetVar("EnabledCount", enabledCount);
    player.SetVar("AlarmCount", alarmEnabled ? 1 : 0);
    player.SetVar("SupervisoryCount", supervisoryEnabled ? 1 : 0);
    player.SetVar("TroubleCount", troubleEnabled ? 1 : 0);
    player.SetVar("MonitorCount", monitorEnabled ? 1 : 0);

    // Update flag for "No Events" message
    player.SetVar("ShowNoEvents", enabledCount === 0);

    console.log("updateNavStates: Finished. EnabledCount:", enabledCount, "ShowNoEvents:", (enabledCount === 0));
}

// Execute the function - This will be called by Storyline triggers
updateNavStates();
}

window.Script21 = function()
{
  function updateNavStates() {
    var player = GetPlayer();
    if (!player) {
        console.error("updateNavStates: Player not found.");
        return;
    }

    // Get enabled status from Storyline variables
    var alarmEnabled = player.GetVar("AlarmEnabled");
    var supervisoryEnabled = player.GetVar("SupervisoryEnabled");
    var troubleEnabled = player.GetVar("TroubleEnabled");
    var monitorEnabled = player.GetVar("MonitorEnabled");

    console.log("updateNavStates: Running - States Enabled:", { A: alarmEnabled, S: supervisoryEnabled, T: troubleEnabled, M: monitorEnabled });

    // Define the order of potential items and their target variable names
    var buttonOrder = [
        { name: "Alarm", enabled: alarmEnabled, variable: "AlarmNavState" },
        { name: "Supervisory", enabled: supervisoryEnabled, variable: "SupervisoryNavState" },
        { name: "Trouble", enabled: troubleEnabled, variable: "TroubleNavState" },
        { name: "Monitor", enabled: monitorEnabled, variable: "MonitorNavState" }
        // Add more here if needed, in the desired display order
    ];

    var positionCounter = 1; // To determine Pos1, Pos2, etc.
    var enabledCount = 0;

    // Determine the target state for each button
    buttonOrder.forEach(function(item) {
        var targetState = "Hidden"; // Default to hidden state name

        if (item.enabled) {
            // If the item is enabled, assign its position state name
            targetState = "Pos" + positionCounter;
            positionCounter++; // Increment for the next enabled item
            enabledCount++;
        }

        // Set the Storyline variable that will trigger the state change in Storyline
        player.SetVar(item.variable, targetState);
        console.log("updateNavStates: Setting " + item.variable + " to: '" + targetState + "'");
    });

    // Update counts for potential display within button states
    player.SetVar("EnabledCount", enabledCount);
    player.SetVar("AlarmCount", alarmEnabled ? 1 : 0);
    player.SetVar("SupervisoryCount", supervisoryEnabled ? 1 : 0);
    player.SetVar("TroubleCount", troubleEnabled ? 1 : 0);
    player.SetVar("MonitorCount", monitorEnabled ? 1 : 0);

    // Update flag for "No Events" message
    player.SetVar("ShowNoEvents", enabledCount === 0);

    console.log("updateNavStates: Finished. EnabledCount:", enabledCount, "ShowNoEvents:", (enabledCount === 0));
}

// Execute the function - This will be called by Storyline triggers
updateNavStates();
}

window.Script22 = function()
{
  function updateNavStates() {
    var player = GetPlayer();
    if (!player) {
        console.error("updateNavStates: Player not found.");
        return;
    }

    // Get enabled status from Storyline variables
    var alarmEnabled = player.GetVar("AlarmEnabled");
    var supervisoryEnabled = player.GetVar("SupervisoryEnabled");
    var troubleEnabled = player.GetVar("TroubleEnabled");
    var monitorEnabled = player.GetVar("MonitorEnabled");

    console.log("updateNavStates: Running - States Enabled:", { A: alarmEnabled, S: supervisoryEnabled, T: troubleEnabled, M: monitorEnabled });

    // Define the order of potential items and their target variable names
    var buttonOrder = [
        { name: "Alarm", enabled: alarmEnabled, variable: "AlarmNavState" },
        { name: "Supervisory", enabled: supervisoryEnabled, variable: "SupervisoryNavState" },
        { name: "Trouble", enabled: troubleEnabled, variable: "TroubleNavState" },
        { name: "Monitor", enabled: monitorEnabled, variable: "MonitorNavState" }
        // Add more here if needed, in the desired display order
    ];

    var positionCounter = 1; // To determine Pos1, Pos2, etc.
    var enabledCount = 0;

    // Determine the target state for each button
    buttonOrder.forEach(function(item) {
        var targetState = "Hidden"; // Default to hidden state name

        if (item.enabled) {
            // If the item is enabled, assign its position state name
            targetState = "Pos" + positionCounter;
            positionCounter++; // Increment for the next enabled item
            enabledCount++;
        }

        // Set the Storyline variable that will trigger the state change in Storyline
        player.SetVar(item.variable, targetState);
        console.log("updateNavStates: Setting " + item.variable + " to: '" + targetState + "'");
    });

    // Update counts for potential display within button states
    player.SetVar("EnabledCount", enabledCount);
    player.SetVar("AlarmCount", alarmEnabled ? 1 : 0);
    player.SetVar("SupervisoryCount", supervisoryEnabled ? 1 : 0);
    player.SetVar("TroubleCount", troubleEnabled ? 1 : 0);
    player.SetVar("MonitorCount", monitorEnabled ? 1 : 0);

    // Update flag for "No Events" message
    player.SetVar("ShowNoEvents", enabledCount === 0);

    console.log("updateNavStates: Finished. EnabledCount:", enabledCount, "ShowNoEvents:", (enabledCount === 0));
}

// Execute the function - This will be called by Storyline triggers
updateNavStates();
}

window.Script23 = function()
{
  function updateNavStates() {
    var player = GetPlayer();
    if (!player) {
        console.error("updateNavStates: Player not found.");
        return;
    }

    // Get enabled status from Storyline variables
    var alarmEnabled = player.GetVar("AlarmEnabled");
    var supervisoryEnabled = player.GetVar("SupervisoryEnabled");
    var troubleEnabled = player.GetVar("TroubleEnabled");
    var monitorEnabled = player.GetVar("MonitorEnabled");

    console.log("updateNavStates: Running - States Enabled:", { A: alarmEnabled, S: supervisoryEnabled, T: troubleEnabled, M: monitorEnabled });

    // Define the order of potential items and their target variable names
    var buttonOrder = [
        { name: "Alarm", enabled: alarmEnabled, variable: "AlarmNavState" },
        { name: "Supervisory", enabled: supervisoryEnabled, variable: "SupervisoryNavState" },
        { name: "Trouble", enabled: troubleEnabled, variable: "TroubleNavState" },
        { name: "Monitor", enabled: monitorEnabled, variable: "MonitorNavState" }
        // Add more here if needed, in the desired display order
    ];

    var positionCounter = 1; // To determine Pos1, Pos2, etc.
    var enabledCount = 0;

    // Determine the target state for each button
    buttonOrder.forEach(function(item) {
        var targetState = "Hidden"; // Default to hidden state name

        if (item.enabled) {
            // If the item is enabled, assign its position state name
            targetState = "Pos" + positionCounter;
            positionCounter++; // Increment for the next enabled item
            enabledCount++;
        }

        // Set the Storyline variable that will trigger the state change in Storyline
        player.SetVar(item.variable, targetState);
        console.log("updateNavStates: Setting " + item.variable + " to: '" + targetState + "'");
    });

    // Update counts for potential display within button states
    player.SetVar("EnabledCount", enabledCount);
    player.SetVar("AlarmCount", alarmEnabled ? 1 : 0);
    player.SetVar("SupervisoryCount", supervisoryEnabled ? 1 : 0);
    player.SetVar("TroubleCount", troubleEnabled ? 1 : 0);
    player.SetVar("MonitorCount", monitorEnabled ? 1 : 0);

    // Update flag for "No Events" message
    player.SetVar("ShowNoEvents", enabledCount === 0);

    console.log("updateNavStates: Finished. EnabledCount:", enabledCount, "ShowNoEvents:", (enabledCount === 0));
}

// Execute the function - This will be called by Storyline triggers
updateNavStates();
}

window.Script24 = function()
{
  function updateNavStates() {
    var player = GetPlayer();
    if (!player) {
        console.error("updateNavStates: Player not found.");
        return;
    }

    // Get enabled status from Storyline variables
    var alarmEnabled = player.GetVar("AlarmEnabled");
    var supervisoryEnabled = player.GetVar("SupervisoryEnabled");
    var troubleEnabled = player.GetVar("TroubleEnabled");
    var monitorEnabled = player.GetVar("MonitorEnabled");

    console.log("updateNavStates: Running - States Enabled:", { A: alarmEnabled, S: supervisoryEnabled, T: troubleEnabled, M: monitorEnabled });

    // Define the order of potential items and their target variable names
    var buttonOrder = [
        { name: "Alarm", enabled: alarmEnabled, variable: "AlarmNavState" },
        { name: "Supervisory", enabled: supervisoryEnabled, variable: "SupervisoryNavState" },
        { name: "Trouble", enabled: troubleEnabled, variable: "TroubleNavState" },
        { name: "Monitor", enabled: monitorEnabled, variable: "MonitorNavState" }
        // Add more here if needed, in the desired display order
    ];

    var positionCounter = 1; // To determine Pos1, Pos2, etc.
    var enabledCount = 0;

    // Determine the target state for each button
    buttonOrder.forEach(function(item) {
        var targetState = "Hidden"; // Default to hidden state name

        if (item.enabled) {
            // If the item is enabled, assign its position state name
            targetState = "Pos" + positionCounter;
            positionCounter++; // Increment for the next enabled item
            enabledCount++;
        }

        // Set the Storyline variable that will trigger the state change in Storyline
        player.SetVar(item.variable, targetState);
        console.log("updateNavStates: Setting " + item.variable + " to: '" + targetState + "'");
    });

    // Update counts for potential display within button states
    player.SetVar("EnabledCount", enabledCount);
    player.SetVar("AlarmCount", alarmEnabled ? 1 : 0);
    player.SetVar("SupervisoryCount", supervisoryEnabled ? 1 : 0);
    player.SetVar("TroubleCount", troubleEnabled ? 1 : 0);
    player.SetVar("MonitorCount", monitorEnabled ? 1 : 0);

    // Update flag for "No Events" message
    player.SetVar("ShowNoEvents", enabledCount === 0);

    console.log("updateNavStates: Finished. EnabledCount:", enabledCount, "ShowNoEvents:", (enabledCount === 0));
}

// Execute the function - This will be called by Storyline triggers
updateNavStates();
}

window.Script25 = function()
{
  // --- START OF SCRIPT in Trigger 1 ---
var player = GetPlayer();
var buttons = ["LI01", "LI02", "LI03", "LI04", "LI05", "LI06", "LI07", "LI08"];

function deselectAll() {
    console.log("Running deselectAll"); // Debugging
    buttons.forEach(function(btn) {
        try {
            player.SetVar(btn + "_state", "Normal");
        } catch(e) {}
    });
    player.SetVar("btnIssueCommand_state", "Disabled");
    player.SetVar("SelectedOption", "None");
}

function selectButton(buttonName) {
    console.log("Running selectButton for: " + buttonName); // Debugging
    // Deselect All First (by setting state vars)
    buttons.forEach(function(btn) {
         try {
            player.SetVar(btn + "_state", "Normal");
         } catch(e) {}
    });
    // Select the Clicked One (by setting state var)
    player.SetVar(buttonName + "_state", "Selected");
    // Update Tracking Var
    player.SetVar("SelectedOption", buttonName);
    // Enable Issue Command (by setting state var)
    player.SetVar("btnIssueCommand_state", "Normal");
}

// --- IMPORTANT: Call this initially ---
console.log("Initial deselectAll call"); // Debugging
deselectAll();
// --- END OF SCRIPT in Trigger 1 ---
}

};
