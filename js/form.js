$(".submitBtn").click(function () {

    let params = {};
    let inputs = $("#bottom_form input");
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            console.log(1111111111,$(input).val())
            alert('This input field is required, please fill in the content!');
            return false;
        }

        params['area_code'] = $('#bottom_form .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }
    // params['msg_content'] = $('#bottom_form textarea[name="msg_content"]').val();
    params['url'] = window.location.href

    $.post('/feedback',
        params, function (res) {

            for (let i = 0; i < inputs.length; i++) {
                let input = inputs[i];
                $(input).val('');
            }
            $('.popupBox').hide();
        })
    alert("Your information has been submitted!");
});

// $(".submitBtn1").click(function () {
//
//     let params = {};
//     let inputs = $("#bottom_form1 input");
//     for (let i = 0; i < inputs.length; i++) {
//         let input = inputs[i];
//         if (input.hasAttribute('required') && $(input).val() === "") {
//             alert('This input field is required, please fill in the content!');
//             return false;
//         }
//
//         params['area_code'] = $('#bottom_form1 .footer-form-phone-select').text();
//         params[$(input).attr('name')] = $(input).val();
//     }
//     params['msg_content'] = $('#bottom_form1 textarea[name="msg_content"]').val();
//     params['url'] = window.location.href
//     $.post('/feedback',
//         params, function (res) {
//
//             for (let i = 0; i < inputs.length; i++) {
//                 let input = inputs[i];
//                 $(input).val('');
//             }
//             $('.popupBox').hide();
//     alert("Your information has been submitted!");
//
//         })
// });
$(".submitBtn1").click(function () {
    let $btn = $(this);

    // 如果按钮已被禁用，阻止重复点击
    if ($btn.prop("disabled")) {
        return false;
    }

    let params = {};
    let inputs = $("#bottom_form1 input");

    // 验证必填项
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            alert('This input field is required, please fill in the content!');
            return false;
        }

        params['area_code'] = $('#bottom_form1 .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }

    params['msg_content'] = $('#bottom_form1 textarea[name="msg_content"]').val();
    params['url'] = window.location.href;

    // 禁用按钮并提示提交中
    $btn.prop("disabled", true).text("Submitting...");

    $.post('/feedback', params, function (res) {
        // 清空表单
        for (let i = 0; i < inputs.length; i++) {
            $(inputs[i]).val('');
        }
        $('#bottom_form1 textarea[name="msg_content"]').val('');
        $('.popupBox').hide();
        alert("Your information has been submitted!");
    }).fail(function () {
        alert("Submission failed, please try again.");
    }).always(function () {
        // 恢复按钮状态
        $btn.prop("disabled", false).text("Submit Now");
    });

    return false; // 阻止默认行为
});

/*$(".submitBtn2").click(function () {
    let params = {};
    let inputs = $("#bottom_form2 input");
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            alert('This input field is required, please fill in the content!');
            return false;
        }

        params['area_code'] = $('#bottom_form2 .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }
    params['msg_content'] = $('#bottom_form2 textarea[name="msg_content"]').val();
    params['url'] = window.location.href
    $.post('/feedback',
        params, function (res) {
            for (let i = 0; i < inputs.length; i++) {
                let input = inputs[i];
                $(input).val('');
            }
            $('.popupBox').hide();
        })
    alert("Your information has been submitted!");
});*/

$(".submitBtn2").click(function () {
    let $btn = $(this);

    // 如果按钮已经被禁用，阻止重复点击
    if ($btn.prop("disabled")) {
        return false;
    }

    let params = {};
    let inputs = $("#bottom_form2 input");

    // 简单验证
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            alert('This input field is required, please fill in the content!');
            return false;
        }

        params['area_code'] = $('#bottom_form2 .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }

    params['msg_content'] = $('#bottom_form2 textarea[name="msg_content"]').val();
    params['url'] = window.location.href;

    // 禁用按钮，防止重复提交
    $btn.prop("disabled", true).text("Submitting...");

    $.post('/feedback', params, function (res) {
        // 清空输入框
        for (let i = 0; i < inputs.length; i++) {
            $(inputs[i]).val('');
        }
        $('#bottom_form2 textarea[name="msg_content"]').val('');
        $('.popupBox').hide();
        alert("Your information has been submitted!");
    }).fail(function () {
        alert("Submission failed, please try again.");
    }).always(function () {
        // 提交完成后恢复按钮
        $btn.prop("disabled", false).text("Submit Now");
    });

    return false;
});


$(".submitBtn3").click(function () {

    let params = {};
    let inputs = $("#bottom_form3 input");
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            alert('This input field is required, please fill in the content!');
            return false;
        }

        params['area_code'] = $('#bottom_form3 .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }
    params['msg_content'] = $('#bottom_form3 textarea[name="msg_content"]').val();
    params['url'] = window.location.href
    $.post('/feedback',
        params, function (res) {

            for (let i = 0; i < inputs.length; i++) {
                let input = inputs[i];
                $(input).val('');
            }
            $('.popupBox').hide();
        })
    alert("Your information has been submitted!");
});

$(".submitBtn4").click(function () {

    let params = {};
    let inputs = $("#bottom_form4 input");
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            alert('This input field is required, please fill in the content!');
            return false;
        }

        params['area_code'] = $('#bottom_form4 .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }
    params['msg_content'] = $('#bottom_form4 textarea[name="msg_content"]').val();
    params['url'] = window.location.href
    $.post('/feedback',
        params, function (res) {

            for (let i = 0; i < inputs.length; i++) {
                let input = inputs[i];
                $(input).val('');
            }
            $('.popupBox').hide();
        })
    alert("Your information has been submitted!");
});