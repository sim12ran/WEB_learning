

    // btn1.onclick = (evt) => {
    //     console.log(evt);
    //     console.log(evt.type);
    //     console.log(evt.target);
    //     console.log(evt.clientX, evt.clientY);

    // };

    // btn1.addEventListener("click", () => {
    //     console.log("button was clicked");
    // });
    // btn1.addEventListener("click",() => {
    //     console.log("button1 was clicked-handler2")
    // })

    // btn1.addEventListener("click",(evt)=>{
    //     console.log("button2 was clicked slowly-handler1");
    // });
    // const handler2 = ()=>{
    //     console.log("button1 was clicked very fast-handler2");
    // }
    // btn1.addEventListener("click",handler2);
    // btn1.removeEventListener("click",handler2);
let mdbtn=document.querySelector("#but");
let currmode="light";
 mdbtn.addEventListener("click",()=>{
    if(currmode==="light"){
    currmode="dark";
    document.querySelector("body").style.backgroundColor="black";
}
    else{
    currmode="light";
    document.querySelector("body").style.backgroundColor="white";
    }
    console.log(currmode);
});
