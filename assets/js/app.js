//answer1 i)
let main_content_div = document.querySelector('#main-content');

//answer1 ii)
for(child of main_content_div.children){
    console.log(child);
}

//answer1 iii)
let all_render_elements = document.querySelectorAll('.render');

var template = ``;
for(render_element of all_render_elements){
    template = template + render_element.innerHTML + '<br>';
}

main_content_div.insertAdjacentHTML('afterend', template);

//answer1 iv)
document.querySelector("#first-name").value = "Akbar";

//answer1 v)
document.querySelector("#last-name").value = "Junaid";
document.querySelector("#email").value = "akbar_j@yahoo.com";





//answer2 i)
console.log(document.querySelector('#form-content').tagName);

//answer2 ii)
console.log(document.querySelector('#lastName').tagName);
console.log(document.querySelector('#lastName').children);

//answer2 iii)
document.querySelector('#lastName').textContent = "Last Name: Bobby";

//answer2 iv)
var main_content = document.querySelector('#main-content');
console.log(main_content.firstElementChild);
console.log(main_content.lastElementChild);

//Get next and previous siblings of id “lastName”.
//answer2 v)
var lastName = document.querySelector('#lastName');
console.log(lastName.previousElementSibling);
console.log(lastName.nextElementSibling);

//Get parent node and node type of element having id “email”
//answer2 vi)
var email = document.querySelector('#email');
console.log(email.parentElement);
console.log(email.tagName);
