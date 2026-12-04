function blockCommentsMask()
{
    new MutationObserver((mutationList, observer) =>
    {
        /********************
        添加日期： 2026-11-22 (UTC+08:00)
        屏蔽内容： 视频页/图文页：评论区底部的遮罩
        屏蔽理由： 会遮挡部分游客可见的评论
        ********************/
        let elements = document.getElementsByTagName("bili-comments");
        if (elements.length > 0 && elements[0].shadowRoot)
        {
            const mask = elements[0].shadowRoot.getElementById('limit-mask');
            if (mask && mask.style.display != "none")
            {
                console.info("准备尝试隐藏评论区遮罩");
                mask.style.display = "none";
            }
        }
    }).observe(document.body, { childList: true, subtree: true });
}
function startVideoDaemon()
{
    const video = document.querySelector("video");
    let isPaused = video.paused;
    video.addEventListener("pause", (event) =>
    {
        console.info("onPause()");
        if (event.target.ended)
            return;
        if (!isPaused)
        {
            setTimeout(() =>
            {
                console.info("准备尝试恢复播放");
                event.target.play();
            }, 333);  // 延迟，避免触发反脚本机制。
        }
    });
    video.addEventListener("mouseup", (event) =>
    {
        console.info("onMouseUp()");
        if (event.button === 0)
        {
            console.info("鼠标按下： 主键");
            isPaused = !isPaused;
        }
    });
    document.body.addEventListener("keydown", (event) =>
    {
        console.info("onKeyDown()");
        if (event.key === " ")
        {
            console.info("键盘按下： 空格");
            isPaused = !isPaused;
        }
    });
}
function blockLoginMask()
{
    new MutationObserver((mutationList, observer) =>
    {
        mutationList.forEach((mutation) =>
        {
            if (mutation.type === "childList")
            {
                mutation.addedNodes.forEach((node) =>
                {
                    if (node.nodeType === Node.ELEMENT_NODE)
                    {
                        if (node.classList.contains("bili-mini-mask"))
                        {
                            node.style.display = "none";
                            setTimeout(() =>
                            {
                                console.info("准备尝试关闭登录遮罩");
                                document.querySelector(".bili-mini-close-icon").click();
                            }, 333);  // 延迟，避免触发反脚本机制。"
                        }
                    }
                });
            }
        });
    }).observe(document.body, { childList: true, subtree: true });
}
function tryCloseDanmaku()
{
    new MutationObserver((mutationList, observer) =>
    {
        let elements = document.getElementsByClassName("bui-danmaku-switch-input");
        if (elements.length > 0)
        {
            const danmaku = elements[0];
            if (danmaku.ariaChecked === 'true')
            {
                danmaku.click();
                console.info(`弹幕状态： true -> ${danmaku.ariaChecked}`);
            }
            if (danmaku.ariaChecked === 'mixed')
            {
                danmaku.click();
                console.info(`弹幕状态： mixed -> ${danmaku.ariaChecked}`);
            }
            observer.disconnect();
        }
    }).observe(document.body, { childList: true, subtree: true });
}
function onDOMContentLoaded()
{
    console.info("onDOMContentLoaded()");
    blockLoginMask();
    if (location.pathname.startsWith("/video"))
    {
        console.info("检测到视频页");
        tryCloseDanmaku();
        startVideoDaemon();
        blockCommentsMask();
    }
    else if (location.pathname.startsWith("/opus"))
    {
        console.info("检测到图文页");
        blockCommentsMask();
    }
}

document.addEventListener("DOMContentLoaded", onDOMContentLoaded);
