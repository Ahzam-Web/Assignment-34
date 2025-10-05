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