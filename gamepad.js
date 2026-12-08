// The standard layout maps a DualShock 4 to Cross, Square, Triangle and the D-pad.
(() => {
 const help = document.getElementById('gamepadHelp');
 const choices = document.getElementById('choices');
 let activeIndex = null, frame = null, previous = [], selected = 0, lastChoice = null, lastTime = 0;

 function connectedPads() {
  try { return Array.from(navigator.getGamepads()).filter(pad => pad && pad.connected); }
  catch (error) { return []; }
 }
 function updateHelp(pad) {
  help.hidden = !pad;
  if (!pad) { Array.from(choices.children).forEach(button => button.classList.remove('gamepad-selected')); return; }
  help.textContent = pad.mapping === 'standard'
   ? '🎮 Flèches : choisir · ✕ : valider · △ : indice · □ : pause · joystick : globe · L1/R1 : zoom'
   : '🎮 Manette détectée, mais ses boutons ne sont pas reconnus par ce navigateur.';
 }
 function setSelection(index) {
  const buttons = Array.from(choices.children);
  if (!buttons.length || buttons[0].disabled) return;
  selected = Math.max(0, Math.min(buttons.length - 1, index));
  buttons.forEach((button,i) => button.classList.toggle('gamepad-selected',i===selected));
  buttons[selected].focus({preventScroll:true});
  buttons[selected].scrollIntoView({block:'nearest',inline:'nearest'});
  lastChoice = buttons[0];
 }
 function tick(time) {
  const pads = connectedPads();
  let pad = pads.find(p => p.index === activeIndex);
  if (!pad) {
   pad = pads[0] || null;
   activeIndex = pad ? pad.index : null;
   previous = [];
   lastTime = 0;
   updateHelp(pad);
  }
  if (!pad) { frame = null; return; }
  if (pad.mapping !== 'standard') { frame = requestAnimationFrame(tick); return; }

  const pressed = i => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
  const justPressed = i => pressed(i) && !previous[i];
  const buttons = Array.from(choices.children);
  const selecting = !document.getElementById('game').hidden && buttons.length && !buttons[0].disabled;
  if (selecting && buttons[0] !== lastChoice) { selected = 0; lastChoice = buttons[0]; buttons[0].classList.add('gamepad-selected'); }

  if (selecting) {
   if (justPressed(12)) setSelection(selected - 2);
   if (justPressed(13)) setSelection(selected + 2);
   if (justPressed(14) && selected%2===1) setSelection(selected - 1);
   if (justPressed(15) && selected%2===0) setSelection(selected + 1);
   if (justPressed(3)) document.getElementById('hintButton').click();
  }
  if (justPressed(0)) {
   if (!document.getElementById('endScreen').hidden) document.getElementById('replay').click();
   else if (selecting) { setSelection(selected); buttons[selected].click(); }
   else if (!document.getElementById('next').hidden) document.getElementById('next').click();
  }
  if (justPressed(2) && !document.getElementById('countdown').hidden) document.getElementById('pauseCountdown').click();
  if (!document.getElementById('game').hidden) {
   if (justPressed(4)) document.getElementById('zoomOut').click();
   if (justPressed(5)) document.getElementById('zoomIn').click();
   const deadzone = .2, x = pad.axes[0] || 0, y = pad.axes[1] || 0;
   const dt = lastTime ? Math.min((time-lastTime)/1000,.05) : 0;
   if (dt && (Math.abs(x)>deadzone || Math.abs(y)>deadzone)) {
    lon -= (Math.abs(x)>deadzone ? x : 0)*75*dt/zoom;
    lat = Math.max(-85,Math.min(85,lat+(Math.abs(y)>deadzone ? y : 0)*75*dt/zoom));
    scheduleGlobeRender();
   }
  }
  previous = pad.buttons.map(button => button.pressed);
  lastTime = time;
  frame = requestAnimationFrame(tick);
 }
 function startPolling() {
  if (typeof navigator.getGamepads !== 'function') return;
  const pads = connectedPads();
  if (!pads.length) return;
  if (activeIndex === null) { activeIndex = pads[0].index; updateHelp(pads[0]); }
  if (frame === null) frame = requestAnimationFrame(tick);
 }
 window.addEventListener('gamepadconnected', startPolling);
 window.addEventListener('gamepaddisconnected', () => {
  const pads = connectedPads();
  if (!pads.some(p => p.index === activeIndex)) {
   activeIndex = pads.length ? pads[0].index : null;
   previous = []; lastTime = 0; updateHelp(pads[0] || null);
  }
 });
 startPolling();
})();
