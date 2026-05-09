let arr = [1, 7, 3, 1, 0, 20, 77];

// JSON string and object
let stringifiedArray = JSON.stringify(arr);
let parsedArray = JSON.parse(stringifiedArray);
console.log(parsedArray);

let updatedArray = document.getElementById("updatedArray");
updatedArray.textContent = stringifiedArray;



let spliceBtton = document.getElementById("spliceBtn");


function spliceBtn() {
    //  splice function
    let startIndex = parseInt(document.getElementById("startIndexInput").value);
    let deleteCountInput = (document.getElementById("deleteCountInput").value);
    let itemToAddInput = (document.getElementById("itemToAddInput").value);

    if (isNaN(startIndex)) {
        alert("Enter the start index");
        return;
    }

    if (deleteCountInput === "") {
        deleteCountInput = 0;
    }
    deleteCountInput = parseInt(deleteCountInput);
    
    if (itemToAddInput === ""){
        parsedArray.splice(startIndex, deleteCountInput);
    }else {
         parsedArray.splice(startIndex, deleteCountInput, itemToAddInput);
    }

   

    let stringifyparsedArray = JSON.stringify(parsedArray);

    updatedArray.textContent = stringifyparsedArray;

}

spliceBtton.onclick = function() {
    spliceBtn();
};