$(document).ready(function(){
    $(document).on('click', '.read-one-product-button', function(){
        var idJGD = $(this).attr('data-id');
        var api_url = "http://localhost/sia101-bsit3b-jgd/module5-files/api-jgd/products/read-one-prod.php?id=" + idJGD;

        $.getJSON(api_url, function(dataJGD){
            var read_one_html = `
                <div class='btn btn-primary pull-right m-b-15px read-product-button'>
                    <span class='glyphicon glyphicon-list'></span> Read Products
                </div>
                <table class='table table-bordered table-hover'>
                    <tr><td>Name</td><td>` + dataJGD.name + `</td></tr>
                    <tr><td>Price</td><td>$` + dataJGD.price + `</td></tr>
                    <tr><td>Description</td><td>` + dataJGD.description + `</td></tr>
                    <tr><td>Category</td><td>` + dataJGD.category_name + `</td></tr>
                </table>`;
            $("#page-content").html(read_one_html);
            changePageTitleJGD("Product Details");
        });       
    }); 
});