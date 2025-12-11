function sendData() {
    const input = $('#inputData').val();
    const numbers = input
        .split(',')
        .map(n => parseFloat(n.trim()))
        .filter(n => !isNaN(n));

    const output = $('#output');
    output.html('<div class="status">⏳ Sending data to backend...</div>');

    $.ajax({
        url: '/api/data',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            input: numbers,
            timestamp: new Date().toISOString()
        }),
        success: function (response) {
            output.html(`
                <div class="status success">✅ ${response.message}</div>
                <strong>Input:</strong> ${numbers.join(', ')}<br>
                <strong>Processed:</strong> ${response.processed_data.join(', ')}<br>
                <strong>Result (doubled):</strong> ${response.result.join(', ')}<br>
                <strong>Time:</strong> ${response.timestamp}
            `);
        },
        error: function (xhr) {
            output.html('<div class="status error">❌ Error: ' + xhr.responseText + '</div>');
        }
    });
}

function clearOutput() {
    $('#output').html('Cleared output');
}

$(document).ready(function () {
    $('#inputData').val('10,20,30');

    $('#sendBtn').on('click', sendData);
    $('#clearBtn').on('click', clearOutput);
});
