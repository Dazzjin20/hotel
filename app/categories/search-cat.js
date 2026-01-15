$(document).ready(function(){
    // Handle Search form submission
    $(document).on('submit', '#search-category-form', function(){
        
        // Get keywords from input field
        var keywords = $(this).find(":input[name='keywords']").val();

        // Path to your Search API (passing keywords as 's')
        var search_url = "http://localhost/sia101-bsit3b-jgd/module5-files/api-jgd/categories/search-rec-cat.php?s=" + keywords;

        // Tell showCategoriesJGD to render using the search results
        showCategoriesJGD(search_url);

        return false;
    });
});