
    $(document).ready(function() {
    // Button click event for decreasing quantity
    $('.minus-btn').click(function(e) {
        e.preventDefault();
        var input = $(this).closest('.quantity').find('input[name="quantity"]');
        var value = parseInt(input.val());
        if (value > 1) {
            input.val(value - 1);
        }
    });

    // Button click event for increasing quantity
    $('.plus-btn').click(function(e) {
        e.preventDefault();
        var input = $(this).closest('.quantity').find('input[name="quantity"]');
        var value = parseInt(input.val());
        input.val(value + 1);
    });
});

