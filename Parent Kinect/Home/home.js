// If you want to dynamically add boxes
const box = document.querySelector('.box');
for (let i = 0; i < 10; i++) {
  const innerBox = document.createElement('div');
  innerBox.classList.add('inner-box');
  innerBox.textContent = `Box ${i + 1}`;
  box.appendChild(innerBox);
}
// Add an event listener to the button
document.getElementById("button").addEventListener("click", function() {
  // Get the value of the text box
  var textBoxValue = document.getElementById("text-box").value;
  // Do something with the value...
  console.log(textBoxValue);
});

// Pop-up Window Code
function openPopup() {
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// Start of points/textbox
function addPost() {
  var postContent = document.getElementById('postInput').value;
  if (postContent) {
    var postList = document.getElementById('postList');
    var newPost = document.createElement('div');
    newPost.className = 'post';
    newPost.textContent = postContent;
    postList.appendChild(newPost);
    document.getElementById('postInput').value = '';  // Clear input after posting
  }
}

//End of points/textbox