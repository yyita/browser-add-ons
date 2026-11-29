let observedSendButton = undefined;
let observedMessageBox = undefined;

function format(HTMLTextAreaElement)
{
    const clock = new Date();
    const year = clock.getFullYear();
    const month = clock.getMonth() + 1;
    const day = clock.getDate();
    const hour = clock.getHours();
    const minute = clock.getMinutes();
    const second = clock.getSeconds();
    const timestamp = `${year}-${month}-${day} ${hour}:${minute}:${second}`;
    HTMLTextAreaElement.value = `<user timestamp="${timestamp}"> ${HTMLTextAreaElement.value} </user>`;
    HTMLTextAreaElement.dispatchEvent(new Event('input', { bubbles: true }));  // 同步内置状态
}

document.addEventListener("DOMContentLoaded", () =>
{
    console.info("callbackDOMContentLoaded()");

    new MutationObserver((mutationList, observer) =>
    {
        const currentSendButton = document.querySelector('.send-button');
        const currentMessageBox = document.querySelector('.el-textarea__inner');

        if (currentSendButton !== observedSendButton || currentMessageBox !== observedMessageBox)
        {
            observedSendButton = currentSendButton;
            observedMessageBox = currentMessageBox;

            if (observedSendButton && observedMessageBox)
            {
                observedSendButton.addEventListener('click', (event) =>
                {
                    if (observedSendButton.classList.contains('send-button--disabled'))
                        return;
                    if (observedSendButton.classList.contains('send-button--stop'))
                        return;
                    format(observedMessageBox);
                }, true);
                observedMessageBox.addEventListener('keydown', (event) =>
                {
                    if (event.key === 'Enter')
                    {
                        if (event.shiftKey)
                            return;
                        format(observedMessageBox);
                    }
                }, true);
            }
        }
    }).observe(document.body, { childList: true, subtree: true, attribute: true });
});
