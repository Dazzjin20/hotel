$(document).ready(function(){
 
    $(document).on('click', '.update-product-button', function(){
        
        // Get the ID from the button attribute
        var idJGD = $(this).attr('data-id');
        
        // URL to read one record
        var read_one_url = "http://localhost/sia101-bsit3b-jgd/module5-files/api-jgd/products/read-one-prod.php?id=" + idJGD;

        // 1. Get the specific product data first
        $.getJSON(read_one_url, function(dataJGD){
            
            // 2. Now load categories to build the dropdown
            // Ensure this URL is correct based on your folder structure
            var category_api_url_JGD = "http://localhost/sia101-bsit3b-jgd/module5-files/api-jgd/categories/read-all-cat.php";

            $.getJSON(category_api_url_JGD, function(catDataJGD){
                
                // Build the Category Dropdown using the category names
                var categories_options_html = `<select name='category_id' class='form-control' required>`;
                
                $.each(catDataJGD.records, function(key, val){
                    // Auto-select the current category of the product
                    if(val.id == dataJGD.category_id) {
                        categories_options_html += `<option value='` + val.id + `' selected>` + val.name + `</option>`;
                    } else {
                        categories_options_html += `<option value='` + val.id + `'>` + val.name + `</option>`;
                    }
                });
                categories_options_html += `</select>`;

                var update_html = `
                    <div id='read-products' class='btn btn-primary pull-right m-b-15px read-product-button'>
                        <span class='glyphicon glyphicon-list'></span> Read Products
                    </div>

                    <form id='update-product-form' action='#' method='post' border='0'>
                        <table class='table table-hover table-responsive table-bordered'>
                            <input type='hidden' name='id' value='` + idJGD + `' />

                            <tr>
                                <td class='w-25-pct'>Name</td>
                                <td class='w-75-pct'><input type='text' name='name' value='` + dataJGD.name + `' class='form-control' required /></td>
                            </tr>
                            <tr>
                                <td>Price</td>
                                <td><input type='number' min='1' step='0.01' name='price' value='` + dataJGD.price + `' class='form-control' required /></td>
                            </tr>
                            <tr>
                                <td>Description</td>
                                <td><textarea name='description' class='form-control' required>` + dataJGD.description + `</textarea></td>
                            </tr>
                            <tr>
                                <td>Category</td>
                                <td>` + categories_options_html + `</td>
                            </tr>
                            <tr>
                                <td></td>
                                <td>
                                    <button type='submit' class='btn btn-info'>
                                        <span class='glyphicon glyphicon-edit'></span> Update Product
                                    </button>
                                </td>
                            </tr>
                        </table>
                    </form>`;

                // Inject to page content
                $("#page-content").html(update_html);
                
                // Change page title using the function defined in app.js
                changePageTitleJGD("Update Product");
            });
            
        }).fail(function() {
            alert("Error: Unable to retrieve product data for ID: " + idJGD);
        });
    });

    // Handle the Update Form Submission
    $(document).on('submit', '#update-product-form', function(){
        
        // Convert form data to JSON format using your serializeObjectfunction
        var form_dataJGD = JSON.stringify($(this).serializeObjectJGD());
        
        $.ajax({
            url: "http://localhost/sia101-bsit3b-jgd/module5-files/api-jgd/products/update-rec-prod.php",
            type : "POST",
            contentType : 'application/json',
            data : form_dataJGD,
            success : function(result) {
                alert("Product was successfully updated.");
                showProductsJGD(); 
            },
            error: function(xhr, resp, text) {
                console.log(xhr.responseText);
                alert("Update failed. Check the console for details.");
            }
        });
        
        return false; 
    });
});