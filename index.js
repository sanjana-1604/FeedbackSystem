import {
    ref,
    push,
    set,
    onValue,
    remove,
    get,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

import { database } from "./firebase.js";
let selectedItem = 0

createList()
function getFormData()
{
    let data = {}
    const name = document.querySelector("#name").value
    const rating = document.querySelector("#rating").value
    data={
        name:name,
        rating:rating,
    }
    return data
}
const submit_btn = document.querySelector("#submit")
submit_btn.addEventListener("click", function(event){
    event.preventDefault()
    const data = getFormData()   
  
if(submit_btn.textContent === 'Submit')
{
     const feedbackRef = ref(database, "feedback");
const newFeedback = push(feedbackRef);

set(newFeedback, {
    name: data.name,
    rating: data.rating
})
.then(() => {
    console.log("Feedback added successfully");
})
.catch((error) => {
    console.log(error);
});

}
else{
    const feedbackRef = ref(database, `feedback+${submit_btn}`);
    update(feedbackRef, {
        name: data.name,
        rating:data.rating,
    })
}
})

function createList()
{
    const ul = document.querySelector("#feedbackList")
   
    const feedbackref = ref(database, "feedback")
    onValue(feedbackref,(snapshot)=>{
         ul.innerHTML = ""
        let obj = snapshot.val()
        if(obj){
        for(let item in obj)
        {
            const li = document.createElement('li')
            li.textContent = `${obj[item].name}  - Rating: ${obj[item].rating}`
            li.dataset.id = item

            const delete_btn= document.createElement('button')
            delete_btn.textContent = "Delete"
            delete_btn.className = 'delete'

            li.appendChild(delete_btn)

            const edit_btn = document.createElement('button')
            edit_btn.textContent = 'Edit'
            edit_btn.className = 'edit'
            li.appendChild(edit_btn)
            ul.appendChild(li)
        }
    }
    })
}
const ul = document.querySelector('#feedbackList')
ul.addEventListener('click', function(event){

    if(event.target.classList.contains('delete'))
    {
        const li = event.target.parentElement
        const id = li.dataset.id
        const feedbackRef = ref(database, `feedback/${id}`);

    remove(feedbackRef)
        .then(() => {
            console.log("Feedback deleted successfully");
        })
        .catch((error) => {
            console.log(error);
        });
        ul.innerHTML = ""
        createList()
    }
    else if(event.target.classList.contains('edit'))
    {
         
        const submit_btn = document.querySelector('#submit')
        submit_btn.textContent = 'Edit Rating'
        const li = event.target.parentElement
        const id = li.dataset.id
        
         const feedbackRef = ref(database, `feedback/${id}`);
        selectedItem = id
    get(feedbackRef)
        .then((snapshot) => {

            if (snapshot.exists()) {
                const data = snapshot.val()
                
                document.querySelector("#name").value = data.name;
                document.querySelector("#rating").value = data.rating;
            }

        })
        .catch(error => console.log(error));       
    }
})

