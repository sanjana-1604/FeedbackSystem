import {
    ref,
    push,
    set,
    onValue,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

import { database } from "./firebase.js";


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
updateList()
})

function updateList()
{
    const ul = document.querySelector("ul")
    const feedbackref = ref(database, "feedback")
    onValue(feedbackref,(snapshot)=>{
        for(item in snapshot.val())
        {
            console.log(item)
        }
    })
}

