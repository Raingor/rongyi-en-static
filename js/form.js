$(".submitBtn").click(function () {

    let params = {};
    let inputs = $("#bottom_form input");
    for (let i = 0; i < inputs.length; i++) {
        let input = inputs[i];
        if (input.hasAttribute('required') && $(input).val() === "") {
            //console.log(1111111111,$(input).val())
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

// 添加邮箱验证函数
function isValidEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
}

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

        // 邮箱格式验证
        if ($(input).attr('name') === 'user_email') {
            const emailValue = $(input).val();
            if (!isValidEmail(emailValue)) {
                alert('Please enter a valid email address!');
                $(input).focus();
                return false;
            }
        }

        params['area_code'] = $('#bottom_form1 .footer-form-phone-select').text();
        params[$(input).attr('name')] = $(input).val();
    }

    // 验证msg_content必填
    let msgContent = $('#bottom_form1 textarea[name="msg_content"]').val();
    if (!msgContent || msgContent.trim() === '') {
        alert('Message field is required, please fill in the content!');
        return false;
    }

    params['msg_content'] = msgContent;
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
        location.href="/thanks.html";
    }).fail(function () {
        alert("Submission failed, please try again.");
    }).always(function () {
        // 恢复按钮状态
        $btn.prop("disabled", false).text("Submit Now");
    });

    return false; // 阻止默认行为
});

// $(".submitBtn2").click(function () {
//     let params = {};
//     let inputs = $("#bottom_form2 input");
//     for (let i = 0; i < inputs.length; i++) {
//         let input = inputs[i];
//         if (input.hasAttribute('required') && $(input).val() === "") {
//             alert('This input field is required, please fill in the content!');
//             return false;
//         }
//
//         params['area_code'] = $('#bottom_form2 .footer-form-phone-select').text();
//         params[$(input).attr('name')] = $(input).val();
//     }
//     params['msg_content'] = $('#bottom_form2 textarea[name="msg_content"]').val();
//     params['url'] = window.location.href
//     $.post('/feedback',
//         params, function (res) {
//             for (let i = 0; i < inputs.length; i++) {
//                 let input = inputs[i];
//                 $(input).val('');
//             }
//             $('.popupBox').hide();
//         })
//     alert("Your information has been submitted!");
// });

$(".submitBtn2").click(function (event) {
    event.preventDefault(); // 阻止默认提交

    const $btn = $(this);
    if ($btn.prop("disabled")) return;

    const $form = $("#bottom_form"); // 确保 ID 一致
    if (!$form.length) {
        alert("Form not found!");
        return;
    }

    const requiredFields = $form.find("input[required], textarea[required]");
    let isValid = true;
    let params = {};

    // 校验必填项
    requiredFields.each(function () {
        const val = $(this).val();
        if (!val || val.trim() === "") {
            alert("Please fill in all required fields!");
            $(this).focus();
            isValid = false;
            return false; // break
        }
    });
    if (!isValid) return;

    // 验证邮箱格式
    const $emailInput = $form.find("input[name='user_email']");
    if ($emailInput.length) {
        const emailValue = $emailInput.val().trim();
        if (!isValidEmail(emailValue)) {
            alert('Please enter a valid email address!');
            $emailInput.focus();
            return false;
        }
    }

    // 收集输入框
    $form.find("input").each(function () {
        const name = $(this).attr("name");
        const val = $(this).val();
        if (name && typeof val === "string") {
            params[name] = val.trim();
        }
    });

    // 收集 textarea
    const msg = $form.find("textarea[name='msg_content']").val();
    params["msg_content"] = typeof msg === "string" ? msg.trim() : "";

    // 可选字段
    const areaCode = $form.find(".footer-form-phone-select").text();
    params["area_code"] = areaCode || "";
    params["url"] = window.location.href;

    // 禁用按钮防止重复点击
    $btn.prop("disabled", true).text("Submitting...");

    $.post("/feedback", params, function (res) {
        $form.find("input, textarea").val("");
        $('.popupBox').hide();
        location.href="/thanks.html";
    }).fail(function () {
        alert("Submission failed, please try again.");
    }).always(function () {
        $btn.prop("disabled", false).text("Submit Now");
    });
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