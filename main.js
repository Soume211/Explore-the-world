// The querySelectorAll() method returns all elements that matches a CSS selector(s).
// The querySelectorAll() method returns a NodeList.
// A NodeList object is a list (collection) of nodes extracted from a document.
const panels = document.querySelectorAll('.panel');
// console.log(panels[1]);

// Function to activate a panel
function activatePanel(panel) {
  // remove the other active classes.
  // removeActiveClasses();
  panels.forEach(function(p){
    p.classList.remove('active');
  });
  // whenever we will click on a panel, we will be adding an active class.
  panel.classList.add('active');
}

// we will loop through the Nodelist.
// The forEach() method calls a function for each element in an array/nodelist.
panels.forEach(function(panel){
  // console.log(panel);
  // We will have an event listner to each one of the panels.
  panel.addEventListener('click', function(){
    // console.log('A panel was clicked');
    activatePanel(panel);
  });
  
  // Accessibility: Keyboard support (Enter and Space keys)
  panel.addEventListener('keydown', function(event){
    console.log(event.key);
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activatePanel(panel);
    }
  });
});