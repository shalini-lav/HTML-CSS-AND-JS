const button = document.querySelector('button')

let resdiv = document.createElement('div')
resdiv.id = 'result'
document.getElementById('wrapper').appendChild(resdiv)

button.addEventListener('click',display)

function display(){
    let input = document.getElementById("input");
    let city = input.options[input.selectedIndex].value;
    let population = 0; literacyRate = 0; language='';

    switch(city){
        case 'Banglore':
            population = 8443675
            literacyRate = 88.71
            language = 'Kannada'
            break
        
        case 'Pollachi':
            population = 16787941
            literacyRate = 86.20
            language = 'Hindi'
            break

        case 'Chennai':
           population = 4646732
           literacyRate = 90.20
           language = 'Tamil'
           break

        case 'Erode':
            population = 16787941
            literacyRate = 86.20
            language = 'Hindi'
            break
    }

    let text = `The Indian city of ${city} has a population of ${population}. Language spoken is ${language}
    and literacy rate is ${literacyRate}%.`;
    console.log(text);

    document.getElementById("result").innerHTML = text;
}