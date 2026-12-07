let budget = Number(localStorage.getItem('budget'))||0
let cart = []
let prices =[]

function input(){
    let money = Number(document.getElementById('inputBudget').value)
    let displayArea = document.getElementById('display')
    if ( money <= 0){
        alert('Please enter a budget')
        document.getElementById('inputBudget').value = ""

    }
 
        if ( money > 0){
            budget= money
          Number(localStorage.setItem('budget',budget))
    }
}


function add(){

    let item = document.getElementById('items').value

     let amount = Number((document.getElementById('amount').value))
    show.innerHTML += `<p>${item}</p>`
   

    if (item.trim() == ''||amount <= 0 ){
        alert('kindly, fill the input')
    }else if (amount > budget){
        alert('insuficient funds')
    }else{
        budget -= amount
        cart.push(item)
        prices.push(amount)
        document.getElementById('display').innerHTML =`<p>  ₦ ${budget}</p>`
        document.getElementById('items').value=''
        document.getElementById('amount').value=''
        displayitem()
        }
}


function removeItem(i){
  let check = confirm('Are you sure you want to delete ?')
  if(check == true){
    budget += prices[i]
    cart.splice(i,1)
    document.getElementById('display').innerHTML = `<p>₦ ${budget}</p> `
    displayitem()
  }
    else{
        displayitem()
    }
}

function displayitem (){
   
     document.getElementById('show').innerHTML = ''
        for (let index = 0; index < cart.length; index++) {
            document.getElementById('show').innerHTML += `<p>${[index + 1]} . ${cart[index]}   ₦${prices[index]}  </p> 
             <button onclick="removeItem(${index})" style="color: red;">Delete item </button>` 
}
}

