const img_list = ['1','2','3','4'];
const btns = document.querySelectorAll('.btn');
const cont = document.querySelector('.container');

index = 0;
btns.forEach((button)=>{
    button.addEventListener('click',() => {
        if(button.classList.contains('btn-right')){
            index ++;
            if(index >= img_list.length){
                  index = 0;
            }
            console.log(index);
            
        }
        else{
            index -- ;
            if(index < 0){
                index = img_list.length -1;
            }
             console.log(index);

        }
        cont.style.background = `url("${img_list[index]}.png") center/cover no-repeat`;
        cont.style.opacity = 1;
        
    },300)
})