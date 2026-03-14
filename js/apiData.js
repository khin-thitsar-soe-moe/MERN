let table = document.getElementById('table');
let temp = '';
function dataFetch() {
    fetch('https://fakestoreapi.com/products')
    .then((apiData)=>apiData.json())
    .then((fetchedData)=>{
        fetchedData.forEach(tableData => {
            temp += `
            <tr>
                <td>${tableData.id}</td>
                <td>${tableData.title}</td>
                <td>${tableData.category}</td>
                <td>${tableData.description}</td>
                <td><img src='${tableData.image}' width='100px'></td>
                <td>${tableData.price}</td>
                <td>${tableData.rating.count}</td>
            </tr>
        `;
            table.innerHTML = `
                <tr>
                    <th>id</th>
                    <th>title</th>
                    <th>category</th>
                    <th>description</th>
                    <th>image</th>
                    <th>price</th>
                    <th>count</th>
                </tr>
            `  +temp;
            
            
        });

        
        
    })

}

dataFetch()

function find(){
    let searchText = document.getElementById('searchText').value.toLowerCase();
    let tr = table.getElementsByTagName('tr');
    for (let i = 0; i < tr.length; i++) {
       let td = tr[i].getElementsByTagName('td')[1];
       console.log(td);
       if(td){
        tableData = td.innerText.toLowerCase();
        if(tableData.indexOf(searchText)>-1){
            tr[i].style.display = "";
        }else{
            tr[i].style.display = "none";
        }
       }
        
    }
    
}
 

