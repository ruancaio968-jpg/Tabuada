function tabuada(){
    let num = document.getElementById('textn')
    let tab = document.getElementById('seltab')
    if(num.value.length == 0 ){
        alert('Digite um número!')
          
    }else{
     let n = Number(num.value)
     let c = 1
     tab.innerHTML = ''
        while(c <= 10 ){
         let item = document.createElement('option')
        //   para criar um elemento dentro do select
        item.text = `${n} x ${c} = ${n*c}`
        item.value = `tab ${c}`
        // importante para outras linguagens
        tab.appendChild(item)
            c++
        }
    }

   
}
