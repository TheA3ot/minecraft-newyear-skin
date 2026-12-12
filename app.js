let file_drop_element = document.querySelector(".file-drop");
let container = document.querySelector(".cont");

let skin_array = [];
let skin_w = 0;
let skin_h = 0;
let nyo_src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADw0lEQVR4AeyWzU8UQRDF36BGwvqtCK5BDVmiBy+iV0PixbP/qWcPJsSjiDFqoi4alUgWEaKsrN8Z32/YJitRx3HJOk6aTFG1XdXV/V6/+RhSyf/W60rvn1CKTy+Mp1hTStfObo73u/3SE/AilV5+k5aXpDcLrcz2GfWdt9LJAw76vEpPwOlEmn4tAXqhLb23gfn8srT6mKg/Kz0Bnwx4937puaS149JR+482xhoXxh31d5WegGONTZD8v2wl3DIJrS5mbolu+Neu9AQs3G3pq1UwbIirtiMm4Yw9Y3utDId9XaUn4OhZ6cHYJsZ9Btyw8WveSuABSdyPlZ6AV+vSxUN++BkltwNWq0undkk8ID3c1/XPCHjW2HyX+y2XpufG0vSK3/Hd9zu5YLzqDvtp3zhnGbx+J3FLWAW1mvRmxA9Gfw/80GN8PPtGCPPxfDNkNaxxyWv1rPPPCGguSLOL0g2f3/WXy5q72dITxysGu+oceey2fz/0+NyjZT159SGreeqxTreGPD2yPD1aLZG/5+8G5uOpmXMPPTaB7yVixsj9EQFLS0vpxsZG2mw20xDj6fm3dlVKrnWUrEn62PFJ2vOqw744PtljBxcXtWt+XiP2G/ad2Vkx1lvDHOZivT3p3bFSyGu/v5za6yJmjNxPCQAcgIN3rFqtlkxNTSX1ej0hbplpj2fEUAc53nPh64hnDHuDVrUCoC8G+NlAAbnqeGVlRdPT08nExESCn5mZSRgjTx01EyYnzKcXPUPvERO8x+vI4CGBmDFqtggAAIAAY58BDmABzvxeYyMQgXXr5HmZQujVW/u7mM1OeYPDBgwQAE1OTm4BBixrbe/B2HZCmA8p9BpzTwgJHlXM+RbiViEOuSE2C2gWCGB+Bpj876xLQlCI6IvRG799LmPkwmmPjo4qgAXY9vq83xDCfObSK/RFGZAKYKSPEUMUuSHAsnl83iJ/mg/96EnMPMAG0CjFZIscm2bzbJy6nTB69fZtt9uCBACjDpTCLUTd1i2wEwv/qkcgIniDz5Tyq/qdHu8lA7LDb9YZCAEsVFaLBJT1ZAa1r6iAQTFd1nWiAsp6MoPaV1TAoJgu6zpRAWU9mUHtKypgUEyXdZ2ogLKezKD2VXkF5BEZCchjqOr5qICqn3AevqiAPIaqno8KqPoJ5+GLCshjqOr5qICqn3AevqiAPIaqno8KqNoJF8UTFVCUsarVRwVU7USL4okKKMpY1eqjAqp2okXxRAUUZaxq9VEBVTvRoniiAooyVrX6qID//UT73f93AAAA//+C8IgZAAAABklEQVQDANCZ05A47lQQAAAAAElFTkSuQmCC";
let nyo_img = new Image();
nyo_img.src = nyo_src;


document.addEventListener("dragleave", (e)=>{e.preventDefault()})
document.addEventListener("dragover", (e)=>{e.preventDefault()})


file_drop_element.addEventListener("dragover", (e)=>{
    file_drop_element.classList.add('filehover')
})

file_drop_element.addEventListener("dragleave", (e)=>{
    file_drop_element.classList.remove('filehover')
})

file_drop_element.addEventListener("drop", (e)=>{
    e.preventDefault();
    file_drop_element.classList.remove('filehover');
    skin_array = Array.from(e.dataTransfer.files);

    if (skin_array.length == 1 && skin_array[0].type == "image/png"){
        let skin = skin_array[0];
        const skin_img = new Image();
        const skin_url = URL.createObjectURL(skin)
        skin_img.onload = function(){
            skin_h = skin_img.naturalHeight;
            skin_w = skin_img.naturalWidth;
            if (skin_h == 64 && skin_w == 64){
                edit_skin(skin, skin_img)
            }else{
                call_error(container)
            }
            URL.revokeObjectURL(skin_url);
        }
        
        skin_img.onerror = function(){
            call_error(container);
            URL.revokeObjectURL(skin_url);
        }
        skin_img.src = skin_url;
    } 
    else{
        call_error(container)
    }

    console.log(skin_array[0])
})

function call_error(target){
    target.classList.add("error")
    setTimeout(()=>{target.classList.remove("error")}, 600)
}

function edit_skin(skin, skin_img){
    if (!nyo_img.complete) {
        nyo_img.onload = () => edit_skin(skin, skin_img);
        return;
    }

    let empty_canvas = document.createElement("canvas");
    empty_canvas.width = 64;
    empty_canvas.height = 64;

    let skin_canvas = empty_canvas.getContext("2d");
    skin_canvas.imageSmoothingEnabled = false;

    skin_canvas.drawImage(skin_img, 0, 0);
    skin_canvas.drawImage(nyo_img, 0, 0);

    empty_canvas.toBlob((blob) => {
        let skin_result = new File([blob], skin.name, { type: "image/png" });

        let skin_download_url = URL.createObjectURL(skin_result);
        let link = document.createElement("a");
        link.href = skin_download_url;
        link.download =  "newyear_" + skin_result.name;

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        URL.revokeObjectURL(skin_download_url);
    }, "image/png");
}