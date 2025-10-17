// 调用本地JS脚本的Auto.js 6脚本
toast("开始执行本地JS脚本");

// 方式1: 直接执行本地JS文件
// 请将"path/to/your/script.js"替换为你要执行的实际脚本路径
try {
    // 示例：执行同目录下的closeWeChat.js脚本
    let scriptPath = files.path("sdcard/脚本/closeWeChat.js");
    if (files.exists(scriptPath)) {
        toast("找到脚本文件: " + scriptPath);
        // 执行脚本
        engines.execScriptFile(scriptPath);
    } else {
        toast("未找到脚本文件: " + scriptPath);
    }
} catch (e) {
    toast("执行脚本时出错: " + e.message);
}

