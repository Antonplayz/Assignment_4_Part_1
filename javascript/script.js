$(document).ready(function () {
    const form = $("form");
    const button = $("#genButton");

    $.validator.addMethod("greaterThan", function (value, element, param) {
        const other = $(param).val();

        if (value === "" || other === "") return false;

        return parseFloat(value) > parseFloat(other);
    }, "Must be greater than the minimum value");

    form.validate({
    rules: {
        mcv: { 
            required: true, 
            number: true,
            range: [-50, 50]
        },
        xcv: { 
            required: true, 
            number: true, 
            greaterThan: "#mcv",
            range: [-50, 50]
        },
        mrv: { 
            required: true, 
            number: true,
            range: [-50, 50]
        },
        xrv: { 
            required: true, 
            number: true, 
            greaterThan: "#mrv",
            range: [-50, 50]
        }
    },

    messages: {
        mcv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            range: "<br>Number must be between -50 and 50"
        },
        xcv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            greaterThan: "<br>Max column must be greater than min column",
            range: "<br>Number must be between -50 and 50"
        },
        mrv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            range: "<br>Number must be between -50 and 50"
        },
        xrv: {
            required: "<br>Enter a number",
            number: "<br>Enter a number",
            greaterThan: "<br>Max row must be greater than min row",
            range: "<br>Number must be between -50 and 50"
        }
    }
});

    $("#mcv, #xcv, #mrv, #xrv").on("input", function () {
        button.prop("disabled", !form.valid());
    });

    button.prop("disabled", true);

    form.on("submit", function(e) {
        e.preventDefault();
        if (!form.valid()) return;

        const mcv = parseInt($("#mcv").val());
        const xcv = parseInt($("#xcv").val());
        const mrv = parseInt($("#mrv").val());
        const xrv = parseInt($("#xrv").val());

        const multtable = $("<table>").attr("id", "multTable");
        const multtablebody = $("<tbody>");

        const numrows = xrv - mrv + 2;
        const numcols = xcv - mcv + 2;

        for (let i = 0; i < numrows; i++) {
            const row = $("<tr>");
            
            for (let j = 0; j < numcols; j++) {
                const cell = $("<td>");
                const rowVal = mrv + i - 1;
                const colVal = mcv + j - 1;
                const prod = rowVal * colVal;

                if (i === 0 && j === 0) {
                    cell.text("");
                } else if (i === 0) {
                    cell.text(colVal);
                } else if (j === 0) {
                    cell.text(rowVal);
                } else {
                    cell.text(prod);
                }

                row.append(cell);
            }
            multtablebody.append(row);
        }

        multtable.append(multtablebody);
        $("#tableDiv").empty();
        $("#tableDiv").append(multtable);
    });
});