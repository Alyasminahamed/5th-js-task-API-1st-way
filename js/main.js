
function getApi() {
    var xhttp = new XMLHttpRequest;

    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var x = JSON.parse(result);
            var contantProduct = x.recipes;
            
            var myText = '';
            for (var i = 0; i < contantProduct.length; i++) {
                var product = `<div class="col-md-4 text-center">
                                    <img src="${contantProduct[i].image_url}" style ="height:350px" class="w-100" alt="xx">
                                    <h5>${contantProduct[i].title}</h5>
                                    <h6>${contantProduct[i].publisher}</h6>
                                </div>`
                myText = myText + product


            }
            document.querySelector(".test").innerHTML = myText;
        }

    }

    xhttp.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza", true);
    xhttp.send();

}

getApi();