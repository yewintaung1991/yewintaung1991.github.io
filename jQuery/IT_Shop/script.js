$(document).ready(function () {
    $('.add-to-cart').click(function () {

        let id = $(this).data('id');
        let name = $(this).data('name');
        let price = $(this).data('price');
        console.log(id, name, price);

        let item = {
            id: id,
            name: name,
            price: price,
            qty: 1
        };
        let status = false;

        let itemdata = localStorage.getItem("item-shops");
        let itemArray;

        if (itemdata == null) {
            itemArray = [];
        } else {
            itemArray = JSON.parse(itemdata);
        }

        
        $.each(itemArray, function (i, v) {
            console.log(v.id);
            if (id == v.id) {
                v.qty++;
                status = true;
            }
        });

        if (status==false) {
            itemArray.push(item);
        }

        let localString = JSON.stringify(itemArray);
        localStorage.setItem("item-shops", localString);
        count();
    });
    count();

    function count() {
        let itemData = localStorage.getItem("item-shops");
        if (itemData) {
            let itemArray = JSON.parse(itemData);
            let count = 0;
            $.each(itemArray, function (i, v) {
                if(itemArray != 0){
                    count += Number(v.qty);
                    $('#count_item').text(count);
                }else{
                    $('#count_item').text('0');
                }
                
            });
        }

        

    }
    getData();
    function getData() {
        let itemData = localStorage.getItem("item-shops");
        if (itemData) {
            let itemArray = JSON.parse(itemData);
            let data = '';
            let n = 1;
            let total = 0;
            $.each(itemArray, function (i,v) {
                let id = v.id;
                let name = v.name;
                let price = v.price;
                let qty = v.qty;
                
                data += `<tr>
                                <td>${n++}</td>
                                <td>${name}</td>
                                <td>${price}</td>
                                <td>
                                <button class="btn btn-sm btn-outline-secondary min" data-index="${i}">-</button>
                                ${qty}
                                <button class="btn btn-sm btn-outline-secondary max" data-index="${i}">+</button>
                                </td>
                                <td>${price * qty}</td>
                
                        </tr>`;
            total += price * qty;

            })
            console.log(data);
            
            $('#tbody').html(data);
        }   
    }

    $('#tbody').on('click', '.max', function () {
            let index = $(this).data('index');
            console.log(index);
            let itemData = localStorage.getItem("item-shops");
            if (itemData) {
                let itemArray = JSON.parse(itemData);
               
                $.each(itemArray, function (i,v) {
                    if (index == i  ) {
                        v.qty++;
                    }
                });
                
                let itemString = JSON.stringify(itemArray);
                localStorage.setItem("item-shops", itemString);
                getData();
            }
    
    
    })
    $('#tbody').on('click', '.min', function () {
            let index = $(this).data('index');
            console.log(index);
            let itemData = localStorage.getItem("item-shops");
            if (itemData) {
                let itemArray = JSON.parse(itemData);
                $.each(itemArray, function (i,v) {
                    if (index == i  ) {
                        v.qty--;
                        if(v.qty == 0){
                            itemArray.splice(i,1);
                        }
                    }
                });
                let itemString = JSON.stringify(itemArray);
                localStorage.setItem("item-shops", itemString);
                getData();
            }
    })

    $('#order').click(function () {
        let ans = confirm('Are you sure to order?');
        if(ans){
            localStorage.clear("item-shops");
            window.location.href = "index.html";
            getData();
            count();
        }
    })
        

           
              
});