/*
==== CURD operations ===
GET => reiterative data,
POST => send data,
PATCH/PUT => update data,
DELETE => delete data

AJAX (async javascript and xml)

readyState ( 0 - 4 )
0 : req not established
1 : established
2 : backend received request
3 : backend processing
4 : backend respond

self study => typescript , oop

================================
JSON (stringify, parse)
*/

var myReq = new XMLHttpRequest();

myReq.open("GET", "https://jsonplaceholder.typicode.com/posts");

myReq.send();

myReq.addEventListener("readystatechange", function(){
    console.log(myReq.readyState)
    if(myReq.readyState == 4){
    console.log(myReq.response); //type of data is string

    //transfer to data object

    console.log(JSON.parse(myReq.response)); //type of data is object
    var var1 = JSON.parse(myReq.response);

    for (let i = 0; i < var1.length; i++) {
        const element = var1[i].userId;
        console.log(element)
    }
}
})

//============================================================


function getPizza(){

    var myReq = new XMLHttpRequest();

    myReq.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza");

    myReq.send();

    var product = ''

    myReq.addEventListener("readystatechange",function(){
        if (myReq.readyState == 4){
            let data = JSON.parse(myReq.response)
            for (let i = 0; i < data.length; i++) {
                const element = data[i];
                product = `
                <div class="col-md-3">
                <div class="bg-info text-center p-3 rounded-3">
                    <div class="image">
                        <img src="" alt="">
                    </div>
                    <div class="caption">
                        <h3>Publisher</h3>
                        <p>lore mis pdf d ddf</p>
                    </div>
                    <div class="buttons-container">
                    </div>
                </div>
            </div>
                `
            }
        }
    }
    )
}

getPizza()