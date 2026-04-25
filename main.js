// @ts-nocheck
let cmHTML, cmCSS, cmJS; // initialized after CodeMirror CDN loads
const slides = [
  {
    section:"HTML Basics",
    title:"Your First HTML Page",
    tag:"basic",
    instruction:"HTML is the skeleton of every web page. Create a heading with <code>&lt;h1&gt;</code> and a paragraph with <code>&lt;p&gt;</code>.",
    hint:"Hint: Try: &lt;h1&gt;Hello World!&lt;/h1&gt; and &lt;p&gt;I'm learning HTML.&lt;/p&gt;",
    html:`<!DOCTYPE html>
<html>
<body>
  <!-- Add an h1 and a p tag here -->
  
</body>
</html>`,css:"",js:"",
    validate:(h)=>/h1/i.test(h)&&/p>/i.test(h)&&/<h1>[^<]+<\/h1>/i.test(h)
  },
  {
    section:"HTML Basics",
    title:"Links & Images",
    tag:"basic",
    instruction:"Add a hyperlink using <code>&lt;a href='...'&gt;</code> and an image with <code>&lt;img src='...' alt='...'&gt;</code>.",
    hint:"Hint: &lt;a href='https://wikipedia.org'&gt;Wikipedia&lt;/a&gt; and &lt;img src='https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' alt='Google Logo' width='200'&gt;",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>Links and Images</h1>
  <!-- Example of a working image link (SVG) -->
  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google Logo" width="200">
  <br><br>
  <!-- Add your own anchor link and another image below -->
  
</body>
</html>`,css:"",js:"",
    validate:(h)=>/href=/i.test(h)&&/<img/i.test(h)&&/alt=/i.test(h)
  },
  {
    section:"HTML Basics",
    title:"Lists & Tables",
    tag:"basic",
    instruction:"Create an unordered list <code>&lt;ul&gt;</code> with at least 3 <code>&lt;li&gt;</code> items. Then add a simple <code>&lt;table&gt;</code> with a header row.",
    hint:"Hint: &lt;ul&gt;&lt;li&gt;Item 1&lt;/li&gt;...&lt;/ul&gt; and &lt;table&gt;&lt;tr&gt;&lt;th&gt;Name&lt;/th&gt;...&lt;/tr&gt;&lt;/table&gt;",
    html:`<!DOCTYPE html>
<html>
<body>
  <!-- Build a ul with 3+ li items -->
  
  <!-- Build a table with a th header -->
  
</body>
</html>`,css:"",js:"",
    validate:(h)=>{const lis=(h.match(/<li/gi)||[]).length;return lis>=3&&/<table/i.test(h)&&/<th/i.test(h)}
  },
  {
    section:"HTML Basics",
    title:"Forms & Inputs",
    tag:"basic",
    instruction:"Build a form with a text input, a submit button, and a label. Use <code>&lt;form&gt;</code>, <code>&lt;input type='text'&gt;</code>, <code>&lt;label&gt;</code>, and <code>&lt;button type='submit'&gt;</code>.",
    hint:"Hint: Don't forget to link label to input using for='id' and id='id'",
    html:`<!DOCTYPE html>
<html>
<body>
  <!-- Build a form with label, text input, and submit button -->
  
</body>
</html>`,css:"",js:"",
    validate:(h)=>/<form/i.test(h)&&/<input/i.test(h)&&/<label/i.test(h)&&/submit/i.test(h)
  },
  {
    section:"HTML Basics",
    title:"Semantic HTML",
    tag:"basic",
    instruction:"Use semantic elements: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, and <code>&lt;footer&gt;</code>.",
    hint:"Semantic HTML helps browsers and screen readers understand page structure.",
    html:`<!DOCTYPE html>
<html>
<body>
  <!-- Use header, nav, main, article, and footer tags -->
  
</body>
</html>`,css:"",js:"",
    validate:(h)=>/<header/i.test(h)&&/<nav/i.test(h)&&/<main/i.test(h)&&/<footer/i.test(h)
  },
  {
    section:"CSS Basics",
    title:"Selectors & Colors",
    tag:"basic",
    instruction:"Style the <code>body</code> with a background color, and an <code>h1</code> with a custom color and font-size. Use the CSS panel on the left.",
    hint:"Hint: body { background: #f0f4f8; } h1 { color: #6c63ff; font-size: 32px; }",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>Styled Heading</h1>
  <p>Some paragraph text below.</p>
</body>
</html>`,css:`/* Add your styles here */
`,js:"",
    validate:(_,c)=>/background/i.test(c)&&/color/i.test(c)&&/font-size/i.test(c)
  },
  {
    section:"CSS Basics",
    title:"Box Model",
    tag:"basic",
    instruction:"Create a <code>&lt;div&gt;</code> and style it with padding, margin, border, and width. Understanding the box model is essential!",
    hint:"Hint: div { width: 200px; padding: 20px; margin: 20px auto; border: 2px solid #6c63ff; }",
    html:`<!DOCTYPE html>
<html>
<body>
  <div class="box">I am a box!</div>
</body>
</html>`,css:`/* Style .box with padding, margin, border, width */
.box {

}`,js:"",
    validate:(_,c)=>/padding/i.test(c)&&/margin/i.test(c)&&/border/i.test(c)&&/width/i.test(c)
  },
  {
    section:"CSS Basics",
    title:"Flexbox Layout",
    tag:"medium",
    instruction:"Use Flexbox to center 3 cards horizontally. Apply <code>display: flex</code> to the container and use <code>justify-content</code> and <code>gap</code>.",
    hint:"Hint: .container { display: flex; justify-content: center; gap: 16px; }",
    html:`<!DOCTYPE html>
<html>
<body>
  <div class="container">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
  </div>
</body>
</html>`,css:`.container {
  /* Make this flex */
}
.card {
  padding: 20px 30px;
  background: #6c63ff;
  color: white;
  border-radius: 8px;
}`,js:"",
    validate:(_,c)=>/display\s*:\s*flex/i.test(c)&&/justify-content/i.test(c)&&/gap/i.test(c)
  },
  {
    section:"CSS Basics",
    title:"CSS Grid",
    tag:"medium",
    instruction:"Use CSS Grid to create a 3-column responsive layout. Use <code>display: grid</code> and <code>grid-template-columns</code>.",
    hint:"Hint: .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }",
    html:`<!DOCTYPE html>
<html>
<body>
  <div class="grid">
    <div class="cell">1</div><div class="cell">2</div><div class="cell">3</div>
    <div class="cell">4</div><div class="cell">5</div><div class="cell">6</div>
  </div>
</body>
</html>`,css:`.grid {
  /* Add grid layout here */
}
.cell {
  background:#4ecca3;color:#0f1117;
  padding:20px;border-radius:6px;text-align:center;font-weight:bold;
}`,js:"",
    validate:(_,c)=>/display\s*:\s*grid/i.test(c)&&/grid-template-columns/i.test(c)
  },
  {
    section:"CSS Basics",
    title:"Animations & Transitions",
    tag:"medium",
    instruction:"Add a CSS transition to a button so it smoothly changes color on hover. Use <code>transition</code> and <code>:hover</code>.",
    hint:"Hint: button { transition: background 0.3s; } button:hover { background: #4ecca3; }",
    html:`<!DOCTYPE html>
<html>
<body>
  <button class="btn">Hover Me!</button>
</body>
</html>`,css:`.btn {
  padding: 12px 28px;
  background: #6c63ff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  /* Add transition here */
}
.btn:hover {
  /* Change style on hover */
}`,js:"",
    validate:(_,c)=>/transition/i.test(c)&&/:hover/i.test(c)
  },
  {
    section:"JavaScript Basics",
    title:"Variables & Console",
    tag:"basic",
    instruction:"Declare variables using <code>let</code> and <code>const</code>, then log them to the console. Open browser DevTools (F12) to see output!",
    hint:"Hint: const name = 'Alice'; let age = 25; console.log(name, age);",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>Open DevTools Console (F12)</h2>
</body>
</html>`,css:"",js:`// Declare a const for your name and a let for your age
// Then console.log both!

`,
    validate:(_,_2,j)=>/const\s+\w+/i.test(j)&&/let\s+\w+/i.test(j)&&/console\.log/i.test(j)
  },
  {
    section:"JavaScript Basics",
    title:"DOM Manipulation",
    tag:"basic",
    instruction:"Select an element with <code>document.getElementById</code> and change its text using <code>.textContent</code>. Then change its style.",
    hint:"Hint: const el = document.getElementById('msg'); el.textContent = 'Changed!'; el.style.color = 'red';",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2 id="msg">Original Text</h2>
  <button onclick="changeIt()">Change!</button>
</body>
</html>`,css:"",js:`function changeIt() {
  // Select #msg and change its text + color
  
}`,
    validate:(_,_2,j)=>/getElementById/i.test(j)&&/textContent|innerText/i.test(j)
  },
  {
    section:"JavaScript Basics",
    title:"Events & Listeners",
    tag:"basic",
    instruction:"Use <code>addEventListener</code> to listen for a button click and show an alert. Also try listening to a keypress event.",
    hint:"Hint: document.getElementById('btn').addEventListener('click', () => alert('Clicked!'));",
    html:`<!DOCTYPE html>
<html>
<body>
  <button id="btn">Click Me</button>
  <input id="inp" type="text" placeholder="Type something...">
  <p id="out"></p>
</body>
</html>`,css:"",js:`// Add a click listener to #btn
// Add a keyup listener to #inp that shows value in #out


`,
    validate:(_,_2,j)=>/addEventListener/i.test(j)&&/click/i.test(j)
  },
  {
    section:"JavaScript Basics",
    title:"Functions & Arrays",
    tag:"basic",
    instruction:"Create a function that takes an array of numbers and returns the sum. Use <code>for...of</code> or <code>Array.reduce</code>.",
    hint:"Hint: function sum(nums) { return nums.reduce((a,b) => a+b, 0); } console.log(sum([1,2,3,4]));",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2 id="result">Sum: ?</h2>
</body>
</html>`,css:"",js:`// Create a sum function and display result in #result
const numbers = [10, 20, 30, 40, 50];

function sum(nums) {
  // your code here
}

document.getElementById('result').textContent = 'Sum: ' + sum(numbers);`,
    validate:(_,_2,j)=>/function\s+\w+/i.test(j)&&/reduce|for/i.test(j)&&/return/i.test(j)
  },
  {
    section:"JavaScript Basics",
    title:"Objects & JSON",
    tag:"medium",
    instruction:"Create a JavaScript object representing a person with name, age, and skills (array). Then use <code>JSON.stringify</code> to display it.",
    hint:"Hint: const person = { name: 'Alice', age: 25, skills: ['HTML', 'CSS'] }; console.log(JSON.stringify(person, null, 2));",
    html:`<!DOCTYPE html>
<html>
<body>
  <pre id="output"></pre>
</body>
</html>`,css:"",js:`// Create a person object with name, age, skills array
// Display it as formatted JSON in #output


`,
    validate:(_,_2,j)=>/\{[\s\S]+name/i.test(j)&&/JSON\.stringify/i.test(j)&&/\[/i.test(j)
  },
  {
    section:"Todo List",
    title:"Todo: HTML Structure",
    tag:"medium",
    instruction:"Build the static HTML structure for a Todo app: a title, an input field with an Add button, and an empty <code>&lt;ul id='todo-list'&gt;</code>.",
    hint:"Hint: Use &lt;input id='todo-input'&gt;, &lt;button id='add-btn'&gt;Add&lt;/button&gt;, and &lt;ul id='todo-list'&gt;&lt;/ul&gt;",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>My Todo List</h1>
  <!-- Add: input#todo-input, button#add-btn, ul#todo-list -->
  
</body>
</html>`,css:`body { font-family: sans-serif; max-width: 500px; margin: 40px auto; padding: 0 20px; }
h1 { color: #6c63ff; }`,js:"",
    validate:(h)=>/todo-input/i.test(h)&&/add-btn/i.test(h)&&/todo-list/i.test(h)&&/<ul/i.test(h)
  },
  {
    section:"Todo List",
    title:"Todo: Add Item",
    tag:"medium",
    instruction:"Wire up the Add button: read the input value, create an <code>&lt;li&gt;</code>, append it to the list, and clear the input. Use <code>document.createElement</code>.",
    hint:"Hint: const li = document.createElement('li'); li.textContent = input.value; ul.appendChild(li);",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>My Todo List</h1>
  <div class="input-row">
    <input id="todo-input" placeholder="Add a task...">
    <button id="add-btn">Add</button>
  </div>
  <ul id="todo-list"></ul>
</body>
</html>`,
    css:`body { font-family: sans-serif; padding: 20px; }
h1 { color: #333; margin-top: 0; }
.input-row { display: flex; gap: 8px; }
#todo-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; }
#add-btn { padding: 10px 20px; background: #6c63ff; color: white; border: none; border-radius: 6px; cursor: pointer; }
#todo-list { margin-top: 16px; padding: 0; list-style: none; }`,
    js:`// Wire up the add button
document.getElementById('add-btn').addEventListener('click', function() {
  const input = document.getElementById('todo-input');
  const ul = document.getElementById('todo-list');
  // Create li, set text, append, clear input
  
});`,
    validate:(_,_2,j)=>/createElement/i.test(j)&&/appendChild/i.test(j)&&/textContent|innerText/i.test(j)&&/value\s*=\s*['"]{2}/i.test(j)||/value\s*=\s*''/i.test(j)||/\.value\s*=\s*""/i.test(j)||(j.includes('createElement')&&j.includes('appendChild')&&j.includes('.value ='))
  },
  {
    section:"Todo List",
    title:"Todo: Delete Item",
    tag:"medium",
    instruction:"Add a Delete button inside each <code>&lt;li&gt;</code>. When clicked, remove the list item from the DOM using <code>parentNode.removeChild</code> or <code>remove()</code>.",
    hint:"Hint: const del = document.createElement('button'); del.textContent = '✕'; del.onclick = () => li.remove();",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>My Todo List</h1>
  <div class="input-row">
    <input id="todo-input" placeholder="Add a task...">
    <button id="add-btn">Add</button>
  </div>
  <ul id="todo-list"></ul>
</body>
</html>`,
    css:`body { font-family: sans-serif; padding: 20px; }
h1 { color: #333; margin-top: 0; }
.input-row { display: flex; gap: 8px; }
#todo-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; }
#add-btn { padding: 10px 20px; background: #6c63ff; color: white; border: none; border-radius: 6px; cursor: pointer; }
#todo-list { margin-top: 16px; padding: 0; list-style: none; }
.todo-item { display: flex; justify-content: space-between; align-items: center; padding: 10px; border: 1px solid #eee; border-radius: 6px; margin-bottom: 8px; }
.del-btn { border: none; background: none; color: #e55; cursor: pointer; font-size: 16px; }`,
    js:`document.getElementById('add-btn').addEventListener('click', function() {
  const input = document.getElementById('todo-input');
  const ul = document.getElementById('todo-list');
  if (!input.value.trim()) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.textContent = input.value;
  // Add a delete button here!
  
  ul.appendChild(li);
  input.value = '';
});`,
    validate:(_,_2,j)=>(/remove\(\)/i.test(j)||/removeChild/i.test(j))&&/click/i.test(j)
  },
  {
    section:"Todo List",
    title:"Todo: Toggle Complete",
    tag:"medium",
    instruction:"Click a todo item to toggle it as complete. Toggle a CSS class that adds <code>text-decoration: line-through</code> and changes the color to gray.",
    hint:"Hint: li.onclick = () => li.classList.toggle('done'); .done { text-decoration: line-through; color: #aaa; }",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>My Todo List</h1>
  <div class="input-row">
    <input id="todo-input" placeholder="Add a task...">
    <button id="add-btn">Add</button>
  </div>
  <ul id="todo-list"></ul>
</body>
</html>`,
    css:`body { font-family: sans-serif; padding: 20px; }
h1 { color: #333; margin-top: 0; }
.input-row { display: flex; gap: 8px; }
#todo-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; }
#add-btn { padding: 10px 20px; background: #6c63ff; color: white; border: none; border-radius: 6px; cursor: pointer; }
#todo-list { margin-top: 16px; padding: 0; list-style: none; }
.todo-item { display: flex; justify-content: space-between; align-items: center; padding: 10px; border: 1px solid #eee; border-radius: 6px; margin-bottom: 8px; cursor: pointer; }
.del-btn { border: none; background: none; color: #e55; cursor: pointer; font-size: 16px; }
.done {
  /* Add styles for completed items */
}`,
    js:`document.getElementById('add-btn').addEventListener('click', function() {
  const input = document.getElementById('todo-input');
  const ul = document.getElementById('todo-list');
  if (!input.value.trim()) return;
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.textContent = input.value;
  const del = document.createElement('button');
  del.className = 'del-btn';
  del.textContent = '✕';
  del.onclick = (e) => { e.stopPropagation(); li.remove(); };
  // Add toggle complete on click
  
  li.appendChild(del);
  ul.appendChild(li);
  input.value = '';
});`,
    validate:(h,c,j)=>/classList\.toggle/i.test(j)&&/done|complete|finished/i.test(j)&&/line-through/i.test(c)
  },
  {
    section:"Todo List",
    title:"Todo: localStorage",
    tag:"advanced",
    instruction:"Persist todos using <code>localStorage</code>. Save the array on every change with <code>localStorage.setItem</code> and load on startup with <code>localStorage.getItem</code>.",
    hint:"Hint: localStorage.setItem('todos', JSON.stringify(todos)); const saved = JSON.parse(localStorage.getItem('todos') || '[]');",
    html:`<!DOCTYPE html>
<html>
<body>
  <h1>My Todo List <small style="font-size:14px;color:#aaa">(persists!)</small></h1>
  <div class="input-row">
    <input id="todo-input" placeholder="Add a task...">
    <button id="add-btn">Add</button>
  </div>
  <ul id="todo-list"></ul>
</body>
</html>`,
    css:`body { font-family: sans-serif; padding: 20px; }
h1 { color: #333; margin-top: 0; }
.input-row { display: flex; gap: 8px; }
#todo-input { flex: 1; padding: 10px; border: 1px solid #ddd; border-radius: 6px; }
#add-btn { padding: 10px 20px; background: #6c63ff; color: white; border: none; border-radius: 6px; cursor: pointer; }
#todo-list { margin-top: 16px; padding: 0; list-style: none; }
.todo-item { display: flex; justify-content: space-between; align-items: center; padding: 10px; border: 1px solid #eee; border-radius: 6px; margin-bottom: 8px; cursor: pointer; }
.del-btn { border: none; background: none; color: #e55; cursor: pointer; font-size: 16px; }
.done { text-decoration: line-through; color: #aaa; }`,
    js:`let todos = JSON.parse(localStorage.getItem('todos') || '[]');

function save() {
  // Save todos array to localStorage
  
}

function render() {
  const ul = document.getElementById('todo-list');
  ul.innerHTML = '';
  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.textContent = todo.text;
    if (todo.done) li.classList.add('done');
    li.onclick = () => { todos[i].done = !todos[i].done; save(); render(); };
    
    const del = document.createElement('button');
    del.className = 'del-btn';
    del.textContent = '✕';
    del.onclick = (e) => { e.stopPropagation(); todos.splice(i,1); save(); render(); };
    
    li.appendChild(del);
    ul.appendChild(li);
  });
}

document.getElementById('add-btn').addEventListener('click', () => {
  const input = document.getElementById('todo-input');
  if (!input.value.trim()) return;
  todos.push({ text: input.value, done: false });
  input.value = '';
  save(); render();
});

render();`,
    validate:(_,_2,j)=>/localStorage\.setItem/i.test(j)&&/localStorage\.getItem/i.test(j)&&/JSON\.stringify/i.test(j)
  },
  {
    section:"Web APIs",
    title:"Geolocation API",
    tag:"medium",
    instruction:"Use the Geolocation API to get the user's coordinates. Call <code>navigator.geolocation.getCurrentPosition()</code> and display latitude/longitude.",
    hint:"Note: Browser will ask for location permission. Use the success callback's coords.latitude and coords.longitude.",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>📍 Geolocation Demo</h2>
  <button id="locate-btn">Get My Location</button>
  <div id="result"></div>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#locate-btn { padding: 10px 24px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
#result { margin-top: 20px; font-size: 18px; }`,js:`document.getElementById('locate-btn').addEventListener('click', () => {
  const result = document.getElementById('result');
  result.textContent = '⏳ Getting location...';
  if (!navigator.geolocation) {
    result.textContent = '❌ Geolocation not supported.';
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      result.innerHTML = '<b>📍 Lat:</b> ' + pos.coords.latitude.toFixed(5) + '<br>' +
        '<b>📍 Lng:</b> ' + pos.coords.longitude.toFixed(5) + '<br>' +
        '<b>🎯 Accuracy:</b> ±' + Math.round(pos.coords.accuracy) + 'm';
    },
    (err) => { result.textContent = '❌ ' + err.message; }
  );
});`,
    validate:(_,_2,j)=>/navigator\.geolocation/i.test(j)&&/getCurrentPosition/i.test(j)
  },
  {
    section:"Web APIs",
    title:"SpeechSynthesis API",
    tag:"medium",
    instruction:"Use the Web Speech API to speak text aloud! Use <code>speechSynthesis.speak()</code> with a new <code>SpeechSynthesisUtterance</code>.",
    hint:"Hint: const msg = new SpeechSynthesisUtterance('Hello!'); speechSynthesis.speak(msg);",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>🔊 Text to Speech</h2>
  <textarea id="tts-text" rows="3">Hello! I am learning Web APIs. This is amazing!</textarea>
  <br><br>
  <button id="speak-btn">▶ Speak</button>
  <button id="stop-btn">⏹ Stop</button>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#tts-text { width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #ddd; font-size: 14px; box-sizing: border-box; }
#speak-btn { padding: 10px 24px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
#stop-btn { padding: 10px 24px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; margin-left: 8px; }`,js:`document.getElementById('speak-btn').addEventListener('click', () => {
  const text = document.getElementById('tts-text').value;
  if (!text.trim()) return;
  speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 1; msg.pitch = 1;
  speechSynthesis.speak(msg);
});
document.getElementById('stop-btn').addEventListener('click', () => speechSynthesis.cancel());`,
    validate:(_,_2,j)=>/SpeechSynthesisUtterance/i.test(j)&&/speechSynthesis\.speak/i.test(j)
  },
  {
    section:"Web APIs",
    title:"Clipboard API",
    tag:"medium",
    instruction:"Use the Clipboard API to copy text! Call <code>navigator.clipboard.writeText()</code>. It returns a Promise — use <code>.then()</code> to confirm success.",
    hint:"Hint: navigator.clipboard.writeText(text).then(() => alert('Copied!')).catch(err => console.error(err));",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>📋 Clipboard API</h2>
  <input id="copy-input" type="text" value="Copy this text!">
  <button id="copy-btn">Copy</button>
  <p id="copy-status"></p>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#copy-input { padding: 10px; width: 300px; border-radius: 6px; border: 1px solid #ddd; font-size: 14px; }
#copy-btn { padding: 10px 20px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; margin-left: 8px; }
#copy-status { color: #22c55e; margin-top: 12px; }`,js:`document.getElementById('copy-btn').addEventListener('click', () => {
  const text = document.getElementById('copy-input').value;
  const status = document.getElementById('copy-status');
  navigator.clipboard.writeText(text)
    .then(() => {
      status.textContent = '✅ Copied to clipboard!';
      setTimeout(() => status.textContent = '', 2000);
    })
    .catch(err => { status.textContent = '❌ Failed: ' + err.message; });
});`,
    validate:(_,_2,j)=>/navigator\.clipboard/i.test(j)&&/writeText/i.test(j)
  },
  {
    section:"Web APIs",
    title:"Notification API",
    tag:"medium",
    instruction:"Use the Notification API to show a browser notification. First request permission with <code>Notification.requestPermission()</code>, then create a <code>new Notification()</code>.",
    hint:"Hint: Notification.requestPermission().then(p => { if(p==='granted') new Notification('Hello!', {body:'World'}); });",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>🔔 Notification API</h2>
  <button id="notify-btn">Send Notification</button>
  <p id="status"></p>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#notify-btn { padding: 12px 28px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
#status { margin-top: 12px; color: #888; }`,js:`document.getElementById('notify-btn').addEventListener('click', () => {
  const status = document.getElementById('status');
  if (!('Notification' in window)) {
    status.textContent = '❌ Notifications not supported here.';
    return;
  }
  Notification.requestPermission().then(p => {
    status.textContent = 'Permission: ' + p;
    if (p === 'granted') {
      new Notification('👋 Hello from CodeLearn!', {
        body: 'You triggered a real browser notification!'
      });
    }
  });
});`,
    validate:(_,_2,j)=>/Notification\.requestPermission/i.test(j)&&/new Notification/i.test(j)
  },
  {
    section:"Web APIs",
    title:"Vibration API",
    tag:"basic",
    instruction:"Use the Vibration API to make the device vibrate (works on mobile!). Call <code>navigator.vibrate()</code> with a pattern like <code>[200, 100, 200]</code>.",
    hint:"Hint: navigator.vibrate([200, 100, 200, 100, 400]); — alternates vibrate/pause durations in ms.",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>📳 Vibration API</h2>
  <p class="subtitle">Works best on mobile devices!</p>
  <button id="vib-btn">Vibrate!</button>
  <button id="stop-btn">Stop</button>
  <p id="status"></p>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
.subtitle { color: #888; }
#vib-btn { padding: 12px 28px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
#stop-btn { padding: 12px 28px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; margin-left: 8px; }
#status { margin-top: 12px; }`,js:`document.getElementById('vib-btn').addEventListener('click', () => {
  const ok = navigator.vibrate([200, 100, 200, 100, 400]);
  document.getElementById('status').textContent = ok
    ? '📳 Vibrating! (works on mobile)'
    : '⚠️ Vibration not supported on this device.';
});
document.getElementById('stop-btn').addEventListener('click', () => {
  navigator.vibrate(0);
  document.getElementById('status').textContent = '⏹ Stopped.';
});`,
    validate:(_,_2,j)=>/navigator\.vibrate/i.test(j)&&/\[/.test(j)
  },
  {
    section:"Web APIs",
    title:"Fullscreen API",
    tag:"medium",
    instruction:"Use the Fullscreen API to make an element go fullscreen. Call <code>element.requestFullscreen()</code> and handle exit with <code>document.exitFullscreen()</code>.",
    hint:"Hint: document.getElementById('box').requestFullscreen(); — listen to fullscreenchange event.",
    html:`<!DOCTYPE html>
<html>
<body>
  <div id="box">
    <h2>Fullscreen Box</h2>
    <button id="fs-btn">Go Fullscreen</button>
  </div>
  <p id="status"></p>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#box { background: #6c63ff; color: white; padding: 40px; border-radius: 12px; text-align: center; max-width: 400px; margin: 20px auto; }
#box h2 { margin-bottom: 12px; margin-top: 0; }
#fs-btn { padding: 10px 24px; background: white; color: #6c63ff; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; }
#status { text-align: center; margin-top: 12px; color: #888; }`,js:`document.getElementById('fs-btn').addEventListener('click', () => {
  const box = document.getElementById('box');
  if (!document.fullscreenElement) {
    box.requestFullscreen().catch(err => {
      document.getElementById('status').textContent = '❌ ' + err.message;
    });
  } else {
    document.exitFullscreen();
  }
});
document.addEventListener('fullscreenchange', () => {
  const inFS = !!document.fullscreenElement;
  document.getElementById('fs-btn').textContent = inFS ? 'Exit Fullscreen' : 'Go Fullscreen';
  document.getElementById('status').textContent = inFS
    ? '✅ In fullscreen! Press ESC to exit.' : '⏹ Exited fullscreen.';
});`,
    validate:(_,_2,j)=>/requestFullscreen/i.test(j)
  },
  {
    section:"Web APIs",
    title:"getUserMedia (Camera)",
    tag:"advanced",
    instruction:"Access the webcam using <code>navigator.mediaDevices.getUserMedia()</code>. Display the live stream in a <code>&lt;video&gt;</code> element.",
    hint:"Hint: navigator.mediaDevices.getUserMedia({video:true}).then(stream => { video.srcObject = stream; video.play(); });",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>📷 Camera Preview</h2>
  <video id="cam" autoplay></video>
  <br><br>
  <button id="start-btn">Start Camera</button>
  <button id="stop-btn">Stop</button>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#cam { width: 100%; max-width: 480px; border-radius: 12px; background: #000; }
#start-btn { padding: 10px 24px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 15px; }
#stop-btn { padding: 10px 24px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 15px; margin-left: 8px; }`,js:`let stream = null;
document.getElementById('start-btn').addEventListener('click', async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const video = document.getElementById('cam');
    video.srcObject = stream;
    await video.play();
  } catch (err) { alert('Camera error: ' + err.message); }
});
document.getElementById('stop-btn').addEventListener('click', () => {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
    stream = null;
    document.getElementById('cam').srcObject = null;
  }
});`,
    validate:(_,_2,j)=>/getUserMedia/i.test(j)&&/srcObject/i.test(j)
  },
  {
    section:"Web APIs",
    title:"Fetch API",
    tag:"medium",
    instruction:"Use the Fetch API to load data from a public API. Call <code>fetch(url)</code>, chain <code>.then(r => r.json())</code>, and display the result.",
    hint:"Try: fetch('https://jsonplaceholder.typicode.com/todos/1').then(r=>r.json()).then(data=>console.log(data));",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>🌐 Fetch API</h2>
  <button id="fetch-btn">Fetch Data</button>
  <pre id="output"></pre>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#fetch-btn { padding: 10px 24px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 15px; }
#output { background: #f5f5f5; padding: 16px; border-radius: 8px; margin-top: 16px; font-size: 13px; white-space: pre-wrap; max-width: 100%; }`,js:`const out = document.getElementById('output');
document.getElementById('fetch-btn').addEventListener('click', () => {
  out.textContent = '⏳ Loading...';
  fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(r => r.json())
    .then(data => { out.textContent = JSON.stringify(data, null, 2); })
    .catch(err => { out.textContent = '❌ ' + err.message; });
});`,
    validate:(_,_2,j)=>/fetch\s*\(/i.test(j)&&/\.json\(\)/i.test(j)&&/\.then/i.test(j)
  },
  {
    section:"Advanced JS",
    title:"Promises & async/await",
    tag:"advanced",
    instruction:"Rewrite the Fetch call using <code>async/await</code> syntax instead of <code>.then()</code>. Use <code>try/catch</code> for error handling.",
    hint:"Hint: async function loadData() { try { const res = await fetch(url); const data = await res.json(); ... } catch(e) { console.error(e); } }",
    html:`<!DOCTYPE html>
<html>
<body>
  <h2>⚡ Async/Await</h2>
  <button id="load-btn">Load User</button>
  <div id="card"></div>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; }
#load-btn { padding: 10px 24px; background: #6c63ff; color: white; border: none; border-radius: 8px; cursor: pointer; }
#card { margin-top: 16px; padding: 16px; border: 1px solid #eee; border-radius: 8px; display: none; }`,js:`document.getElementById('load-btn').addEventListener('click', async () => {
  const card = document.getElementById('card');
  card.style.display = 'block';
  card.innerHTML = '⏳ Loading...';
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
    const data = await res.json();
    card.innerHTML = '<b>👤 ' + data.name + '</b><br>📧 ' + data.email + '<br>🏢 ' + data.company.name + '<br>🌐 ' + data.website;
  } catch(e) {
    card.textContent = '❌ ' + e.message;
  }
});`,
    validate:(_,_2,j)=>/async/i.test(j)&&/await/i.test(j)&&/try/i.test(j)
  },
  {
    section:"Advanced JS",
    title:"LocalStorage Patterns",
    tag:"advanced",
    instruction:"Build a theme toggle that saves user preference using localStorage. Toggling light/dark mode should persist after page refresh.",
    hint:"Hint: Store theme in localStorage and apply it on load using document.body.className = savedTheme;",
    html:`<!DOCTYPE html>
<html>
<body>
  <button id="toggle">Toggle Theme</button>
  <p>Refresh the page — theme should persist!</p>
</body>
</html>`,css:`body { font-family: sans-serif; padding: 20px; transition: background 0.3s, color 0.3s; }
body.dark { background: #0f1117; color: #e2e4f0; }
body.light { background: #ffffff; color: #111111; }
#toggle { padding: 12px 28px; border-radius: 8px; border: 2px solid #6c63ff; cursor: pointer; font-size: 15px; font-weight: bold; background: transparent; color: inherit; }`,js:`const saved = localStorage.getItem('cl-theme') || 'light';
document.body.className = saved;
const btn = document.getElementById('toggle');
btn.textContent = saved === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
btn.addEventListener('click', () => {
  const next = document.body.className === 'dark' ? 'light' : 'dark';
  document.body.className = next;
  localStorage.setItem('cl-theme', next);
  btn.textContent = next === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
});`,
    validate:(_,_2,j)=>/localStorage/i.test(j)&&/dark|light/i.test(j)&&/toggle|classList/i.test(j)
  },
  {
    section:"Putting It Together",
    title:"Complete Todo App",
    tag:"advanced",
    instruction:"The final Todo app — now with <strong>due dates</strong>! Each task shows a colour-coded badge: <span style='color:#166534;background:#dcfce7;padding:1px 6px;border-radius:20px;font-size:12px'>✅ done</span>, <span style='color:#991b1b;background:#fee2e2;padding:1px 6px;border-radius:20px;font-size:12px'>🔴 overdue</span>, or <span style='color:#1e40af;background:#dbeafe;padding:1px 6px;border-radius:20px;font-size:12px'>📅 date</span>. Try adding tasks with past and future due dates!",
    hint:"Bonus: Add a due date to any task. If the date has already passed the badge turns red (overdue). Click a task to mark it done.",
    html:`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Todo App</title>
</head>
<body>
  <div class="app">
    <h1>✅ Todo App</h1>

    <!-- Main input row: text + Add button -->
    <div class="input-row">
      <input id="todo-input" type="text" placeholder="What needs to be done?">
      <button id="add-btn">Add</button>
    </div>

    <!-- Optional due date row -->
    <div class="date-row">
      <label for="due-date">Due date (optional)</label>
      <input id="due-date" type="date">
    </div>

    <!-- Filters: All | Active | Done | Overdue -->
    <div class="filters">
      <button class="filter active" data-filter="all">All</button>
      <button class="filter" data-filter="active">Active</button>
      <button class="filter" data-filter="done">Done</button>
      <button class="filter" data-filter="overdue">Overdue</button>
    </div>

    <ul id="todo-list"></ul>

    <div id="footer">
      <span id="count"></span>
      <button id="clear-done">Clear Done</button>
    </div>
  </div>
</body>
</html>`,
    css:`/* ── Variables ───────────────────────────── */
:root {
  --accent:  #6c63ff;
  --danger:  #ef4444;
  --success: #22c55e;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: system-ui, sans-serif;
  background: #f0f2ff;
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 40px 20px;
}

/* ── App card ────────────────────────────── */
.app {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(108, 99, 255, 0.12);
  padding: 32px;
  width: 100%;
  max-width: 520px;
}

h1 {
  color: var(--accent);
  margin-bottom: 24px;
  font-size: 24px;
}

/* ── Input row ───────────────────────────── */
.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

input[type="text"] {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  transition: border 0.2s;
}

input[type="text"]:focus { border-color: var(--accent); }

/* ── Due-date row ────────────────────────── */
.date-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.date-row label {
  font-size: 12px;
  color: #aaa;
  white-space: nowrap;
}

input[type="date"] {
  padding: 6px 10px;
  border: 1.5px solid #e0e0e0;
  border-radius: 8px;
  font-size: 12px;
  outline: none;
  cursor: pointer;
  color: #888;
  background: #fafafa;
  transition: border 0.2s;
}

input[type="date"]:focus { border-color: var(--accent); }

button#add-btn {
  padding: 12px 20px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: opacity 0.2s;
}

button#add-btn:hover { opacity: 0.85; }

/* ── Filter buttons ──────────────────────── */
.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.filter {
  padding: 6px 14px;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: none;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.15s;
}

.filter.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

/* ── Todo list ───────────────────────────── */
ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid #eee;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s;
}

li:hover { background: #f8f8ff; }

/* Strikethrough text when task is done */
li.done .text {
  text-decoration: line-through;
  color: #bbb;
}

.text {
  flex: 1;
  font-size: 15px;
}

/* ── Status badges ───────────────────────── */
.badge {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 20px;
  font-weight: 600;
  white-space: nowrap;
  user-select: none;
}

/* Green badge: task is marked done */
.badge-done {
  background: #dcfce7;
  color: #166534;
}

/* Red badge: due date has already passed */
.badge-overdue {
  background: #fee2e2;
  color: #991b1b;
}

/* Blue badge: due date is in the future */
.badge-upcoming {
  background: #dbeafe;
  color: #1e40af;
}

/* ── Delete button ───────────────────────── */
.del {
  background: none;
  border: none;
  color: #ccc;
  cursor: pointer;
  font-size: 18px;
  padding: 0 2px;
  line-height: 1;
}

.del:hover { color: var(--danger); }

/* ── Footer ──────────────────────────────── */
#footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  font-size: 13px;
  color: #aaa;
}

#clear-done {
  background: none;
  border: none;
  cursor: pointer;
  color: #aaa;
  font-size: 13px;
}

#clear-done:hover { color: var(--danger); }`,
    js:`// ── State ────────────────────────────────────────────────────────
let todos  = JSON.parse(localStorage.getItem('todos-v3') || '[]');
let filter = 'all';

// ── Persistence ───────────────────────────────────────────────────
function save() {
  localStorage.setItem('todos-v3', JSON.stringify(todos));
}

// ── Date / status logic ───────────────────────────────────────────
// Returns: 'done' | 'overdue' | 'upcoming' | null (no due date)
function getStatus(todo) {
  if (todo.done) return 'done';
  if (!todo.due) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);            // midnight today
  const due = new Date(todo.due);

  return due < today ? 'overdue' : 'upcoming';
}

// Build a colour-coded badge <span> for a todo
function makeBadge(todo) {
  const status = getStatus(todo);
  if (!status) return null;               // no badge if no due date

  const badge = document.createElement('span');
  badge.className = 'badge badge-' + status;

  if (status === 'done')         badge.textContent = '\u2705 done';
  else if (status === 'overdue') badge.textContent = '\uD83D\uDD34 overdue \u2022 ' + todo.due;
  else                           badge.textContent = '\uD83D\uDCC5 ' + todo.due;

  return badge;
}

// ── Render ────────────────────────────────────────────────────────
function render() {
  const ul = document.getElementById('todo-list');

  // Filter todos based on the active filter button
  const visible = todos.filter((t) => {
    const s = getStatus(t);
    if (filter === 'all')     return true;
    if (filter === 'done')    return t.done;
    if (filter === 'active')  return !t.done;
    if (filter === 'overdue') return s === 'overdue';
    return true;
  });

  ul.innerHTML = '';

  visible.forEach((todo) => {
    const idx = todos.indexOf(todo);

    const li = document.createElement('li');
    if (todo.done) li.classList.add('done');

    // Text span
    const span       = document.createElement('span');
    span.className   = 'text';
    span.textContent = todo.text;

    // Status badge (null if no due date)
    const badge = makeBadge(todo);

    // Delete button
    const del       = document.createElement('button');
    del.className   = 'del';
    del.textContent = '\u00d7';
    del.title       = 'Delete';
    del.onclick = (e) => {
      e.stopPropagation();
      todos.splice(idx, 1);
      save();
      render();
    };

    // Click the item to toggle done
    li.onclick = () => {
      todos[idx].done = !todos[idx].done;
      save();
      render();
    };

    li.appendChild(span);
    if (badge) li.appendChild(badge);   // insert badge before delete btn
    li.appendChild(del);
    ul.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.done).length;
  document.getElementById('count').textContent = remaining + ' remaining';
}

// ── Add todo ──────────────────────────────────────────────────────
document.getElementById('add-btn').addEventListener('click', () => {
  const inp     = document.getElementById('todo-input');
  const dateInp = document.getElementById('due-date');
  const text    = inp.value.trim();
  if (!text) return;

  // Store the due date (empty string → null so we can detect "no date")
  todos.push({ text, done: false, due: dateInp.value || null });

  inp.value      = '';
  dateInp.value  = '';
  save();
  render();
});

// Enter key submits
document.getElementById('todo-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('add-btn').click();
});

// Clear all done items
document.getElementById('clear-done').addEventListener('click', () => {
  todos = todos.filter((t) => !t.done);
  save();
  render();
});

// Filter buttons
document.querySelectorAll('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    document.querySelectorAll('.filter').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

// Clear stale browser-cached value from the date input on load
document.getElementById('due-date').value = '';

render();`,
    validate:()=>true
  }
];

// ── Formatted slide patches: CSS & JS with comments ───────────────

// [5] CSS: Selectors & Colors
slides[5].html=`<!DOCTYPE html><html lang="en"><body>
  <h1>Styled Heading</h1>
  <p>Paragraph — inherits body font &amp; colour</p>
  <p class="highlight">Class selector: .highlight</p>
  <span id="badge">ID selector: #badge</span>
</body></html>`;
slides[5].css=`/* Element selector — targets every <body> on the page */
body {
  background: #f0f4f8;
  font-family: 'Segoe UI', sans-serif;
  padding: 40px;
  color: #333;
}
/* Element selector — targets every <h1> */
h1 {
  color: #6c63ff;
  font-size: 32px;
  margin-bottom: 8px;
}
/* Class selector — prefix with dot (.)  reusable on many elements */
.highlight {
  background: #6c63ff;
  color: #fff;
  padding: 4px 12px;
  border-radius: 4px;
  display: inline-block;
}
/* ID selector — prefix with #  unique: use on one element only */
#badge {
  display: inline-block;
  margin-top: 12px;
  background: #4ecca3;
  color: #0f1117;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 700;
}`;

// [6] CSS: Box Model
slides[6].html=`<!DOCTYPE html><html lang="en"><body>
  <h2>CSS Box Model</h2>
  <!-- Every element = Content + Padding + Border + Margin -->
  <div class="box">Box A — standard</div>
  <div class="box box-alt">Box B — larger padding</div>
</body></html>`;
slides[6].css=`body { font-family: sans-serif; background: #f0f4f8; padding: 24px; }
h2 { color: #333; margin-bottom: 16px; }
.box {
  width: 260px;              /* content area width */
  padding: 20px;             /* space INSIDE the border */
  margin: 20px auto;         /* space OUTSIDE; auto = centred */
  border: 2px solid #6c63ff; /* visible edge */
  border-radius: 8px;
  background: #fff;
  color: #6c63ff;
  font-weight: bold;
  text-align: center;
}
/* Override values for the second box */
.box-alt {
  border-color: #4ecca3;
  color: #4ecca3;
  padding: 36px;             /* bigger padding = bigger inner space */
  margin-top: 0;
}`;

// [7] CSS: Flexbox Layout
slides[7].html=`<!DOCTYPE html><html lang="en"><body>
  <!-- .container is the flex parent that arranges its children -->
  <div class="container">
    <div class="card">&#127912;<br>Design</div>
    <div class="card">&#128187;<br>Code</div>
    <div class="card">&#128640;<br>Deploy</div>
  </div>
</body></html>`;
slides[7].css=`body {
  background: #0f1117;
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
/* Flex container — controls how children are laid out */
.container {
  display: flex;             /* turn on Flexbox */
  justify-content: center;  /* horizontal alignment */
  align-items: stretch;     /* vertical alignment */
  gap: 20px;                /* space between items */
  flex-wrap: wrap;          /* wrap to next row on small screens */
}
/* Flex item */
.card {
  flex: 1;                  /* grow to fill equal share of space */
  min-width: 120px;
  max-width: 160px;
  background: #1a1d27;
  border: 1px solid #2e3147;
  border-radius: 12px;
  padding: 28px 16px;
  text-align: center;
  color: #6c63ff;
  font-size: 18px;
  font-weight: 600;
  transition: transform 0.2s;
}
.card:hover { transform: translateY(-4px); }`;

// [8] CSS: Grid
slides[8].html=`<!DOCTYPE html><html lang="en"><body>
  <h2>CSS Grid Gallery</h2>
  <!-- All direct children of .grid become grid items -->
  <div class="grid">
    <div class="cell">1 HTML</div>
    <div class="cell">2 CSS</div>
    <div class="cell">3 JS</div>
    <div class="cell">4 React</div>
    <div class="cell wide">5 Fullstack &mdash; spans 2 cols</div>
    <div class="cell">6 Node</div>
  </div>
</body></html>`;
slides[8].css=`body { font-family: sans-serif; background: #0f1117; color: #e2e4f0; padding: 24px; }
h2 { color: #6c63ff; margin-bottom: 16px; }
/* Grid container */
.grid {
  display: grid;                           /* enable CSS Grid */
  grid-template-columns: repeat(3, 1fr);  /* 3 equal-width columns */
  gap: 16px;                              /* gap between rows & cols */
}
.cell {
  background: #4ecca3;
  color: #0f1117;
  padding: 28px 16px;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
  transition: opacity 0.2s;
}
.cell:hover { opacity: 0.8; }
/* span 2 = stretch this cell across 2 columns */
.wide { grid-column: span 2; background: #6c63ff; color: #fff; }`;

// [9] CSS: Animations & Transitions
slides[9].html=`<!DOCTYPE html><html lang="en"><body>
  <h2>Hover &amp; Animation</h2>
  <button class="btn">Hover Me!</button>
  <button class="btn btn-outline">Outline</button>
  <div class="pulse-box">Pulsing with @keyframes</div>
</body></html>`;
slides[9].css=`body {
  font-family: sans-serif;
  background: #0f1117;
  color: #e2e4f0;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
h2 { color: #6c63ff; }
.btn {
  padding: 12px 28px;
  background: #6c63ff;
  color: #fff;
  border: 2px solid #6c63ff;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  /* transition: smoothly animate property changes on :hover */
  transition: background 0.3s, transform 0.2s, box-shadow 0.3s;
}
/* :hover — applies when the mouse is over the element */
.btn:hover {
  background: #4ecca3;
  color: #0f1117;
  border-color: #4ecca3;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(78, 204, 163, 0.35);
}
.btn-outline { background: transparent; color: #6c63ff; margin-left: 10px; }
.btn-outline:hover { background: #6c63ff; color: #fff; }
/* @keyframes — define named animation steps */
@keyframes pulse {
  0%   { box-shadow: 0 0 0 0    rgba(108, 99, 255, 0.5); }
  70%  { box-shadow: 0 0 0 12px rgba(108, 99, 255, 0);   }
  100% { box-shadow: 0 0 0 0    rgba(108, 99, 255, 0);   }
}
.pulse-box {
  padding: 16px 24px;
  border: 2px solid #6c63ff;
  border-radius: 10px;
  color: #6c63ff;
  font-weight: 600;
  /* animation: name  duration  timing      repeat */
  animation:   pulse  1.8s      ease-out    infinite;
}`;

// [10] JS: Variables & Console
slides[10].html=`<!DOCTYPE html><html lang="en"><body>
  <h2>Variables &amp; Console</h2>
  <p>Open DevTools Console (F12) to see output!</p>
  <pre id="out" style="background:#1a1d27;color:#4ecca3;padding:16px;
    border-radius:8px;font-size:14px;white-space:pre-wrap;"></pre>
</body></html>`;
slides[10].js=`// const — value NEVER changes after declaration
const name = 'Alice';
const birthYear = 2000;
const skills = ['HTML', 'CSS', 'JavaScript'];

// let — value CAN be reassigned later
let age   = 2025 - birthYear;
let level = 'Beginner';

// String concatenation to build a message
const greeting = 'Hi, I am ' + name + '! Age: ' + age +
                 '. Skills: ' + skills.join(', ') + '.';

// console.log — prints to the DevTools Console (open with F12)
console.log('Name:',   name);
console.log('Age:',    age);
console.log('Skills:', skills);
console.log(greeting);

// Display on the page too
document.getElementById('out').textContent = greeting;

// let CAN be reassigned
level = 'Intermediate';
console.log('Level updated to:', level);

// Trying to reassign const throws a TypeError:
// name = 'Bob'; // Uncaught TypeError: Assignment to constant variable`;

// [11] JS: DOM Manipulation
slides[11].js=`// Track how many times the button has been clicked
let clicks = 0;
const messages = ['Hello, DOM!', 'JS is powerful!', 'Change anything!'];
const colours  = ['#6c63ff', '#4ecca3', '#f59e0b'];

function changeIt() {
  // getElementById — select an element by its id attribute
  const msg     = document.getElementById('msg');
  const counter = document.getElementById('count');

  clicks++;
  const idx = (clicks - 1) % messages.length;

  // .textContent — sets (or reads) the visible text of the element
  msg.textContent = messages[idx];

  // .style.property — applies an inline CSS style
  msg.style.color      = colours[idx];
  msg.style.transition = 'color 0.3s';

  // Update the click counter display
  counter.textContent = clicks;
}

function resetIt() {
  const msg = document.getElementById('msg');
  msg.textContent = 'Click the button to change me!';
  msg.style.color = '';   // empty string removes the inline style
  clicks = 0;
  document.getElementById('count').textContent = 0;
}`;

// [12] JS: Events & Listeners
slides[12].js=`// addEventListener(eventName, callbackFn)
// The callback runs every time the specified event fires.

// --- 'click' event: fires when the element is clicked ---
const btn = document.getElementById('btn');
btn.addEventListener('click', () => {
  btn.textContent      = 'Clicked! \u2705';
  btn.style.background = '#4ecca3';
  btn.style.color      = '#0f1117';
});

// --- 'keyup' event: fires after each key is released ---
const inp = document.getElementById('inp');
const out = document.getElementById('out');
inp.addEventListener('keyup', () => {
  // inp.value holds the current text inside the input field
  out.textContent = 'You typed: ' + inp.value;
});

// --- 'dblclick' event: fires on a double-click ---
btn.addEventListener('dblclick', () => {
  btn.textContent      = 'Double-clicked! \uD83C\uDF89';
  btn.style.background = '#f59e0b';
});`;

// [13] JS: Functions & Arrays
slides[13].js=`// Function declaration — hoisted, callable before the definition
function sum(nums) {
  // Array.reduce combines all values into one result
  // acc  = accumulator (running total)
  // curr = current item in the array
  return nums.reduce((acc, curr) => acc + curr, 0);
}

// Arrow function — shorter syntax, great for one-liners
const average = (nums) => sum(nums) / nums.length;

const numbers = [10, 20, 30, 40, 50];

const total = sum(numbers);      // 150
const avg   = average(numbers);  // 30

// Display results on the page
document.getElementById('result').innerHTML =
  'Sum: <strong>' + total + '</strong> &nbsp;|&nbsp; ' +
  'Average: <strong>' + avg + '</strong>';

console.log('Sum:', total, '| Average:', avg);`;

// [14] JS: Objects & JSON
slides[14].js=`// Object literal — key: value pairs wrapped in { }
const person = {
  name:    'Alice',
  age:     25,
  skills:  ['HTML', 'CSS', 'JavaScript'],    // array value
  address: { city: 'Jakarta', country: 'ID'} // nested object
};

// Dot notation — access a property by name
console.log(person.name);          // 'Alice'
console.log(person.skills[1]);     // 'CSS'
console.log(person.address.city);  // 'Jakarta'

// JSON.stringify — converts an object to a JSON string
// Arguments: (value, replacer, indentSpaces)
const json = JSON.stringify(person, null, 2);

// Display the formatted JSON in the <pre> element
document.getElementById('output').textContent = json;

// JSON.parse — converts a JSON string back to an object
const copy = JSON.parse(json);
console.log('Parsed back:', copy.name, '|', copy.skills);`;

// [16] Todo: Add Item — wire up the add button
slides[16].js=`document.getElementById('add-btn').addEventListener('click', function() {
  const input = document.getElementById('todo-input');
  const ul    = document.getElementById('todo-list');

  // Guard: skip empty or whitespace-only input
  if (!input.value.trim()) return;

  // createElement — create a new <li> element in memory
  const li = document.createElement('li');
  li.style.cssText = 'padding:10px;border:1px solid #eee;' +
                     'border-radius:6px;margin-bottom:8px;';

  // Set the visible text of the new list item
  li.textContent = input.value;

  // appendChild — attach the <li> to the end of the <ul>
  ul.appendChild(li);

  // Clear the input so the user can type the next task
  input.value = '';
});`;

// [17] Todo: Delete Item — add a delete button inside each li
slides[17].js=`document.getElementById('add-btn').addEventListener('click', function() {
  const input = document.getElementById('todo-input');
  const ul    = document.getElementById('todo-list');
  if (!input.value.trim()) return;

  // Create the list item
  const li = document.createElement('li');
  li.style.cssText = 'display:flex;justify-content:space-between;' +
    'align-items:center;padding:10px;border:1px solid #eee;' +
    'border-radius:6px;margin-bottom:8px;';
  li.textContent = input.value;

  // Create a delete button and place it inside the list item
  const del = document.createElement('button');
  del.textContent  = '\u2715'; // x symbol
  del.style.cssText = 'border:none;background:none;color:#e55;' +
                      'cursor:pointer;font-size:16px;';

  // .remove() — removes the element from the DOM entirely
  del.onclick = () => li.remove();

  li.appendChild(del); // attach button to the item
  ul.appendChild(li);  // attach item to the list
  input.value = '';
});`;

// [18] Todo: Toggle Complete — toggle 'done' class on click
slides[18].js=`document.getElementById('add-btn').addEventListener('click', function() {
  const input = document.getElementById('todo-input');
  const ul    = document.getElementById('todo-list');
  if (!input.value.trim()) return;

  const li = document.createElement('li');
  li.style.cssText = 'display:flex;justify-content:space-between;' +
    'align-items:center;padding:10px;border:1px solid #eee;' +
    'border-radius:6px;margin-bottom:8px;cursor:pointer;';
  li.textContent = input.value;

  // Delete button (stopPropagation prevents toggling when deleting)
  const del = document.createElement('button');
  del.textContent  = '\u2715';
  del.style.cssText = 'border:none;background:none;color:#e55;cursor:pointer;font-size:16px;';
  del.onclick = (e) => { e.stopPropagation(); li.remove(); };

  // classList.toggle — adds 'done' if absent, removes it if present
  // The CSS .done rule applies line-through + grey colour
  li.onclick = () => li.classList.toggle('done');

  li.appendChild(del);
  ul.appendChild(li);
  input.value = '';
});`;

// [19] Todo: localStorage — persist todos across page refreshes
slides[19].js=`// JSON.parse converts the stored string back to an array
// If nothing is stored yet, use an empty array as the default
let todos = JSON.parse(localStorage.getItem('todos') || '[]');

function save() {
  // JSON.stringify converts the array to a string for storage
  // localStorage.setItem persists it in the browser permanently
  localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
  const ul = document.getElementById('todo-list');
  ul.innerHTML = ''; // clear the list before re-rendering

  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    li.style.cssText = 'display:flex;justify-content:space-between;' +
      'align-items:center;padding:10px;border:1px solid #eee;' +
      'border-radius:6px;margin-bottom:8px;cursor:pointer;';
    li.textContent = todo.text;

    // Apply the 'done' style if this todo is already completed
    if (todo.done) li.classList.add('done');

    // Toggle done state, then save and re-render
    li.onclick = () => { todos[i].done = !todos[i].done; save(); render(); };

    const del = document.createElement('button');
    del.textContent  = '\u2715';
    del.style.cssText = 'border:none;background:none;color:#e55;cursor:pointer;font-size:16px;';
    del.onclick = (e) => { e.stopPropagation(); todos.splice(i, 1); save(); render(); };

    li.appendChild(del);
    ul.appendChild(li);
  });
}

document.getElementById('add-btn').addEventListener('click', () => {
  const input = document.getElementById('todo-input');
  if (!input.value.trim()) return;
  todos.push({ text: input.value, done: false });
  input.value = '';
  save();
  render();
});

render(); // load and display saved todos on page load`;

// ── HTML placeholder patches ───────────────────────────────────────

// [0] HTML Basics: Your First HTML Page
slides[0].html=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>

  <!-- h1 = main heading (use only one per page) -->
  <h1>Hello, World!</h1>

  <!-- p = paragraph of body text -->
  <p>I'm learning HTML — the language that builds the web.</p>

  <!-- You can nest inline tags inside a paragraph -->
  <p>HTML stands for <strong>HyperText Markup Language</strong>.</p>

</body>
</html>`;

// [1] HTML Basics: Links & Images
slides[1].html=`<!DOCTYPE html>
<html lang="en">
<body>
  <h1>Links and Images</h1>

  <!-- a = anchor tag; href sets the destination URL      -->
  <!-- target="_blank" opens the link in a new tab         -->
  <a href="https://www.google.com" target="_blank">
    Visit Google &rarr;
  </a>

  <br><br>

  <!-- img = image (self-closing — no closing tag needed)  -->
  <!-- src = image URL                                     -->
  <!-- alt = text description (required for accessibility) -->
  <img
    src="https://via.placeholder.com/300x140/6c63ff/ffffff?text=CodeLearn"
    alt="CodeLearn placeholder banner"
    width="300"
  >

</body>
</html>`;

// [2] HTML Basics: Lists & Tables
slides[2].html=`<!DOCTYPE html>
<html lang="en">
<body>

  <!-- ul = unordered list — displays as bullet points -->
  <h2>My Skills</h2>
  <ul>
    <li>HTML &mdash; structure</li>
    <li>CSS &mdash; styling</li>
    <li>JavaScript &mdash; interactivity</li>
    <li>Git &mdash; version control</li>
  </ul>

  <!-- ol = ordered list — displays as numbered items -->
  <h2>Steps to Build a Page</h2>
  <ol>
    <li>Write HTML</li>
    <li>Add CSS styles</li>
    <li>Add JavaScript</li>
  </ol>

  <!-- table: tr = row | th = header cell | td = data cell -->
  <h2>Language Overview</h2>
  <table border="1" cellpadding="8" cellspacing="0">
    <tr>
      <th>Language</th>
      <th>Purpose</th>
      <th>Difficulty</th>
    </tr>
    <tr>
      <td>HTML</td>
      <td>Structure</td>
      <td>Easy</td>
    </tr>
    <tr>
      <td>CSS</td>
      <td>Styling</td>
      <td>Easy</td>
    </tr>
    <tr>
      <td>JavaScript</td>
      <td>Behaviour</td>
      <td>Medium</td>
    </tr>
  </table>

</body>
</html>`;

// [3] HTML Basics: Forms & Inputs
slides[3].html=`<!DOCTYPE html>
<html lang="en">
<body>
  <h2>Sign Up Form</h2>

  <!-- form: wraps all inputs                             -->
  <!-- action: URL where data is sent on submit           -->
  <!-- method: GET (visible in URL) or POST (hidden)      -->
  <form action="#" method="GET">

    <!-- label for="id" links the label text to the input -->
    <label for="fullname">Full Name:</label><br>
    <input
      type="text"
      id="fullname"
      name="fullname"
      placeholder="e.g. Alice Smith"
    ><br><br>

    <label for="email">Email Address:</label><br>
    <input
      type="email"
      id="email"
      name="email"
      placeholder="alice@example.com"
    ><br><br>

    <!-- select creates a dropdown menu -->
    <label for="level">Experience Level:</label><br>
    <select id="level" name="level">
      <option value="beginner">Beginner</option>
      <option value="intermediate">Intermediate</option>
      <option value="advanced">Advanced</option>
    </select><br><br>

    <!-- type="submit" sends the form data to action URL -->
    <button type="submit">Sign Up</button>

  </form>
</body>
</html>`;

// [4] HTML Basics: Semantic HTML
slides[4].html=`<!DOCTYPE html>
<html lang="en">
<body>

  <!-- header: site branding / logo / top of page -->
  <header>
    <h1>My Blog</h1>
    <p>Sharing what I learn every day</p>
  </header>

  <!-- nav: links for site navigation -->
  <nav>
    <a href="#">Home</a> |
    <a href="#">Posts</a> |
    <a href="#">About</a>
  </nav>

  <!-- main: the primary content of the page -->
  <main>

    <!-- article: a self-contained piece of content -->
    <article>
      <h2>Why Semantic HTML Matters</h2>
      <p>
        Semantic tags describe the <strong>meaning</strong> of content,
        not just its appearance. Screen readers, search engines, and
        developers all benefit from tags like &lt;article&gt; over
        a generic &lt;div&gt;.
      </p>
    </article>

    <!-- aside: supplementary / sidebar content -->
    <aside>
      <p><em>Tip: Use only one &lt;h1&gt; per page for SEO.</em></p>
    </aside>

  </main>

  <!-- footer: copyright, links, contact info -->
  <footer>
    <p>&copy; 2025 My Blog. All rights reserved.</p>
  </footer>

</body>
</html>`;

// [15] Todo: HTML Structure — complete todo skeleton
slides[15].html=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Todo List</title>
</head>
<body>

  <h1>My Todo List</h1>

  <!-- Input row: text field + add button side by side -->
  <div style="display:flex; gap:8px; margin-bottom:16px;">

    <!-- id="todo-input" — JS uses this to read what you typed -->
    <input
      id="todo-input"
      type="text"
      placeholder="Add a new task..."
      style="flex:1; padding:10px; border:1px solid #ddd; border-radius:6px;"
    >

    <!-- id="add-btn" — JS attaches a click listener to this -->
    <button
      id="add-btn"
      style="padding:10px 20px; background:#6c63ff;
             color:white; border:none; border-radius:6px; cursor:pointer;">
      Add
    </button>

  </div>

  <!-- id="todo-list" — JS appends <li> items here dynamically -->
  <ul id="todo-list"></ul>

</body>
</html>`;

slides[15].css=`/* Page layout */
body {
  font-family: sans-serif;
  max-width: 500px;
  margin: 40px auto;
  padding: 0 20px;
}

/* Heading colour */
h1 {
  color: #6c63ff;
  margin-bottom: 20px;
}

/* Remove default bullet points and indent */
ul {
  list-style: none;
  padding: 0;
}`;

// ── Remaining CSS & JS format patches ─────────────────────────────

// [18] Todo: Toggle Complete — fill in the .done CSS placeholder
slides[18].css=`/* .done is toggled on/off by li.classList.toggle('done') in JS */
.done {
  text-decoration: line-through; /* strike through completed text  */
  color: #aaa;                   /* grey out the text              */
  opacity: 0.7;                  /* slightly fade the whole item   */
}`;

// [30] Complete Todo App — expand minified CSS to standard format
slides[30].css=`/* ── CSS Custom Properties (variables) ─────────────── */
:root {
  --accent:  #6c63ff;
  --danger:  #ef4444;
  --success: #22c55e;
}

/* ── Box-model reset ─────────────────────────────────── */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ── Page ────────────────────────────────────────────── */
body {
  font-family: system-ui, sans-serif;
  background: #f0f2ff;
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 40px 20px;
}

/* ── App card ────────────────────────────────────────── */
.app {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(108, 99, 255, 0.12);
  padding: 32px;
  width: 100%;
  max-width: 480px;
}

h1 {
  color: var(--accent);
  margin-bottom: 24px;
  font-size: 24px;
}

/* ── Input row ───────────────────────────────────────── */
.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  transition: border 0.2s;
}

input:focus {
  border-color: var(--accent);
}

button#add-btn {
  padding: 12px 20px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  transition: opacity 0.2s;
}

button#add-btn:hover {
  opacity: 0.85;
}

/* ── Filter buttons ──────────────────────────────────── */
.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.filter {
  padding: 6px 14px;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: none;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.15s;
}

.filter.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

/* ── Todo list ───────────────────────────────────────── */
ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid #eee;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s;
}

li:hover {
  background: #f8f8ff;
}

/* Strikethrough style for completed items */
li.done .text {
  text-decoration: line-through;
  color: #bbb;
}

.text {
  flex: 1;
  font-size: 15px;
}

/* ── Delete button ───────────────────────────────────── */
.del {
  background: none;
  border: none;
  color: #ccc;
  cursor: pointer;
  font-size: 18px;
  padding: 0 2px;
  line-height: 1;
}

.del:hover {
  color: var(--danger);
}

/* ── Footer ──────────────────────────────────────────── */
#footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  font-size: 13px;
  color: #aaa;
}

#clear-done {
  background: none;
  border: none;
  cursor: pointer;
  color: #aaa;
  font-size: 13px;
}

#clear-done:hover {
  color: var(--danger);
}`;

// [30] Complete Todo App — format compact JS to standard style
slides[30].js=`// ── State ────────────────────────────────────────────────────────
// Load persisted todos from localStorage (or start with empty array)
let todos  = JSON.parse(localStorage.getItem('todos-v2') || '[]');
let filter = 'all'; // current filter: 'all' | 'active' | 'done'

// ── Persistence ───────────────────────────────────────────────────
function save() {
  // Convert the array to JSON and store it in the browser
  localStorage.setItem('todos-v2', JSON.stringify(todos));
}

// ── Render ────────────────────────────────────────────────────────
function render() {
  const ul = document.getElementById('todo-list');

  // Filter the todos array based on the active button
  const visible = todos.filter((t) =>
    filter === 'all' ||
    (filter === 'done'   &&  t.done) ||
    (filter === 'active' && !t.done)
  );

  ul.innerHTML = ''; // clear before re-drawing

  visible.forEach((todo) => {
    const idx = todos.indexOf(todo); // original index for mutations

    // ── List item ─────────────────────────────────────────────────
    const li = document.createElement('li');
    if (todo.done) li.classList.add('done');

    // ── Text span ─────────────────────────────────────────────────
    const span       = document.createElement('span');
    span.className   = 'text';
    span.textContent = todo.text;

    // ── Delete button ─────────────────────────────────────────────
    const del       = document.createElement('button');
    del.className   = 'del';
    del.textContent = '\u00d7'; // times symbol
    del.title       = 'Delete';
    del.onclick = (e) => {
      e.stopPropagation();   // prevent toggle when clicking delete
      todos.splice(idx, 1);
      save();
      render();
    };

    // ── Toggle done on item click ─────────────────────────────────
    li.onclick = () => {
      todos[idx].done = !todos[idx].done;
      save();
      render();
    };

    li.appendChild(span);
    li.appendChild(del);
    ul.appendChild(li);
  });

  // Update the "X remaining" count in the footer
  const remaining = todos.filter((t) => !t.done).length;
  document.getElementById('count').textContent = remaining + ' remaining';
}

// ── Add todo ──────────────────────────────────────────────────────
document.getElementById('add-btn').addEventListener('click', () => {
  const inp  = document.getElementById('todo-input');
  const text = inp.value.trim();
  if (!text) return;

  todos.push({ text, done: false });
  inp.value = '';
  save();
  render();
});

// Allow pressing Enter to submit
document.getElementById('todo-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('add-btn').click();
});

// ── Clear completed ───────────────────────────────────────────────
document.getElementById('clear-done').addEventListener('click', () => {
  todos = todos.filter((t) => !t.done);
  save();
  render();
});

// ── Filter buttons ────────────────────────────────────────────────
document.querySelectorAll('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;

    // Remove 'active' from all filter buttons, then add to clicked one
    document.querySelectorAll('.filter').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    render();
  });
});

// ── Initial render ────────────────────────────────────────────────
render();`;

const sections = [...new Set(slides.map(s=>s.section))];
let currentSlide = 0;
let completed = {};
let activeTab = 'html';

function saveCompleted(){}

function buildSidebar(){
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = '';
  sections.forEach(sec => {
    const secEl = document.createElement('div');
    secEl.className = 'sidebar-section';
    secEl.textContent = sec;
    sidebar.appendChild(secEl);
    slides.forEach((slide, i) => {
      if (slide.section !== sec) return;
      const el = document.createElement('div');
      el.className = 'slide-item' + (i===currentSlide?' active':'') + (completed[i]?' completed':'');
      el.innerHTML = `<span class="slide-num">${i+1}</span><span style="flex:1">${slide.title}</span>${completed[i]?'<span class="check">✓</span>':''}`;
      el.onclick = () => goToSlide(i);
      sidebar.appendChild(el);
    });
  });
}

function isLocked(i){ return false; }

function getEditorValues(){
  return { html:cmHTML.getValue(), css:cmCSS.getValue(), js:cmJS.getValue() };
}

function setEditorValues(slide){
  cmHTML.setValue(slide.html||'');
  cmCSS.setValue(slide.css||'');
  cmJS.setValue(slide.js||'');
  setTimeout(()=>{ cmHTML.refresh(); cmCSS.refresh(); cmJS.refresh(); }, 20);
}

function switchTab(tab){
  activeTab = tab;
  ['html','css','js'].forEach(t=>{
    document.getElementById('editor-'+t).style.display = t===tab?'block':'none';
    document.getElementById('tab-'+t).classList.toggle('active', t===tab);
  });
  if(tab==='html') cmHTML.refresh();
  else if(tab==='css') cmCSS.refresh();
  else cmJS.refresh();
}

function runPreview(){
  const {html, css, js} = getEditorValues();
  let doc = html || '';
  
  if (css.trim()) {
    if (doc.includes('</head>')) {
      doc = doc.replace('</head>', `<style>\n${css}\n</style></head>`);
    } else if (doc.includes('<body>')) {
      doc = doc.replace('<body>', `<head><style>\n${css}\n</style></head><body>`);
    } else {
      doc = `<style>\n${css}\n</style>\n` + doc;
    }
  }

  if (js.trim()) {
    if (doc.includes('</body>')) {
      doc = doc.replace('</body>', `<script>\n${js}\n<\/script></body>`);
    } else {
      doc = doc + `\n<script>\n${js}\n<\/script>`;
    }
  }

  const iframe = document.getElementById('preview');
  iframe.srcdoc = doc;
}

function updateUI(){
  const slide = slides[currentSlide];
  document.getElementById('slide-title').textContent = slide.title;
  document.getElementById('slide-instruction').innerHTML = slide.instruction;
  document.getElementById('slide-hint').innerHTML = slide.hint||'';
  const tag = document.getElementById('slide-tag');
  tag.textContent = slide.tag;
  tag.className = 'tag tag-'+slide.tag;
  setEditorValues(slide);
  const hasCSS = (slide.css||'').trim().length > 0;
  const hasJS = (slide.js||'').trim().length > 0;
  document.getElementById('tab-css').style.display = 'block';
  document.getElementById('tab-js').style.display = 'block';
  switchTab(hasCSS&&!hasJS?'css':hasJS&&!slide.html?'js':'html');
  document.getElementById('validate-status').textContent = completed[currentSlide]?'✓ Completed!':'';
  document.getElementById('validate-status').className = completed[currentSlide]?'status-pass':'';
  document.getElementById('btn-next').disabled = currentSlide >= slides.length-1;
  document.getElementById('btn-prev').disabled = currentSlide === 0;
  const pct = Math.round((Object.keys(completed).length / slides.length)*100);
  document.getElementById('progress-fill').style.width = pct+'%';
  document.getElementById('prog-text').textContent = `Slide ${currentSlide+1} of ${slides.length}`;
  document.getElementById('prog-pct').textContent = pct+'%';
  buildSidebar();
  runPreview();
}

function validateSlide(){
  const {html, css, js} = getEditorValues();
  const slide = slides[currentSlide];
  let pass = false;
  try { pass = slide.validate(html, css, js); } catch(e){}
  const status = document.getElementById('validate-status');
  if(pass){
    completed[currentSlide] = true;
    saveCompleted();
    status.textContent = '✓ Looks great! Well done!';
    status.className = 'status-pass';
    document.getElementById('btn-next').disabled = currentSlide >= slides.length-1;
    buildSidebar();
    if(currentSlide===slides.length-1){
      setTimeout(()=>document.getElementById('completion-modal').classList.add('show'), 600);
    }
  } else {
    status.textContent = '✗ Not quite right — check the hint!';
    status.className = 'status-fail';
  }
}

function goToSlide(i){
  currentSlide = i;
  updateUI();
}

function nextSlide(){
  if(currentSlide < slides.length-1){ currentSlide++; updateUI(); }
}

function prevSlide(){
  if(currentSlide > 0){ currentSlide--; updateUI(); }
}

function restartCourse(){
  completed = {}; saveCompleted(); currentSlide=0;
  document.getElementById('completion-modal').classList.remove('show');
  updateUI();
}

// Keyboard listeners handled by CodeMirror

// ── CodeMirror init (CDN already loaded in <head>) ──
const _cmOpts = { theme:'dracula', lineNumbers:true, indentUnit:2, tabSize:2,
  indentWithTabs:false, lineWrapping:true,
  extraKeys:{ 'Tab': cm => cm.replaceSelection('  ') } };
cmHTML = CodeMirror(document.getElementById('editor-html'), {..._cmOpts, mode:'htmlmixed'});
cmCSS  = CodeMirror(document.getElementById('editor-css'),  {..._cmOpts, mode:'css'});
cmJS   = CodeMirror(document.getElementById('editor-js'),   {..._cmOpts, mode:'javascript'});
[cmHTML, cmCSS, cmJS].forEach(cm => cm.on('change', () => {
  clearTimeout(window._rt);
  window._rt = setTimeout(runPreview, 500);
}));
updateUI();
